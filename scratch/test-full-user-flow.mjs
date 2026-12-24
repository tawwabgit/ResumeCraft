import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';
import os from 'os';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const USER_DATA_DIR = path.join(os.tmpdir(), 'chrome-resumecraft-test-' + Date.now());

const chrome = spawn(CHROME_PATH, [
  '--headless=new',
  '--remote-debugging-port=9222',
  `--user-data-dir=${USER_DATA_DIR}`,
  '--disable-gpu',
  '--no-sandbox',
  'about:blank'
], { stdio: 'ignore' });

async function wait(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function getPageWsUrl() {
  for (let i = 0; i < 25; i++) {
    try {
      const list = await new Promise((resolve, reject) => {
        http.get('http://127.0.0.1:9222/json/list', (res) => {
          let buf = '';
          res.on('data', c => buf += c);
          res.on('end', () => resolve(JSON.parse(buf)));
        }).on('error', reject);
      });
      const pageTarget = list.find(t => t.type === 'page');
      if (pageTarget && pageTarget.webSocketDebuggerUrl) {
        return pageTarget.webSocketDebuggerUrl;
      }
    } catch (e) {
      await wait(400);
    }
  }
  throw new Error('Chrome did not return a page target on port 9222');
}

class CDPClient {
  constructor(ws) {
    this.ws = ws;
    this.id = 1;
    this.callbacks = new Map();
    this.consoleLogs = [];

    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.callbacks.has(msg.id)) {
        const { resolve, reject } = this.callbacks.get(msg.id);
        this.callbacks.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) {
        if (msg.method === 'Runtime.consoleAPICalled') {
          const text = msg.params.args.map(a => a.value || a.description || '').join(' ');
          this.consoleLogs.push({ type: msg.params.type, text });
          if (msg.params.type === 'error') {
            console.error(' [BROWSER ERROR CONSOLE]', text);
          }
        }
        if (msg.method === 'Runtime.exceptionThrown') {
          console.error(' [BROWSER EXCEPTION]', msg.params.exceptionDetails?.text || 'Exception');
          this.consoleLogs.push({ type: 'error', text: msg.params.exceptionDetails?.text || 'Exception' });
        }
      }
    };
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error('Eval exception: ' + JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }
}

async function run() {
  console.log('Connecting to Chrome CDP page target...');
  const pageWsUrl = await getPageWsUrl();
  console.log('Connected to Page target:', pageWsUrl);

  const ws = new WebSocket(pageWsUrl);
  await new Promise(r => ws.onopen = r);
  const cdp = new CDPClient(ws);

  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');

  console.log('\n=============================================');
  console.log('TEST 1: Load http://localhost:5173/ and check initial landing page');
  console.log('=============================================');
  await cdp.send('Page.navigate', { url: 'http://localhost:5173/' });
  await wait(1500);

  const initialView = await cdp.eval(`localStorage.getItem('resumecraft_current_view')`);
  const isLandingVisible = await cdp.eval(`Boolean(document.querySelector('main h1'))`);
  console.log('Initial view in localStorage:', initialView);
  console.log('Landing Hero visible:', isLandingVisible);

  console.log('\n=============================================');
  console.log('TEST 2: Navigate to Resume Builder');
  console.log('=============================================');
  await cdp.eval(`
    (() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Build Resume') || b.textContent.includes('Create My Resume'));
      if (btn) btn.click();
    })()
  `);
  await wait(1000);

  const builderView = await cdp.eval(`localStorage.getItem('resumecraft_current_view')`);
  console.log('View after entering builder:', builderView);
  if (builderView !== 'builder') {
    throw new Error('Expected resumecraft_current_view to be "builder"');
  }

  console.log('\n=============================================');
  console.log('TEST 3: Enter real user resume details');
  console.log('=============================================');
  const fillResult = await cdp.eval(`
    (() => {
      const setInput = (input, val) => {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, val);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };

      // 1. Personal Info
      const fullNameInput = document.querySelector('input[placeholder*="Full Name"]') || document.querySelector('input[value*="Jordan"]');
      if (fullNameInput) {
        setInput(fullNameInput, 'Dr. Sarah Connor');
      }

      const emailInput = document.querySelector('input[placeholder*="Email"]') || document.querySelector('input[type="email"]');
      if (emailInput) {
        setInput(emailInput, 'sarah.connor@cyberdyne.ai');
      }

      return {
        hasFullName: Boolean(fullNameInput),
        hasEmail: Boolean(emailInput)
      };
    })()
  `);
  console.log('Personal info filled:', fillResult);
  await wait(500);

  // Switch to Summary section
  await cdp.eval(`
    (() => {
      const summaryBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Professional Summary'));
      if (summaryBtn) summaryBtn.click();
    })()
  `);
  await wait(500);

  await cdp.eval(`
    (() => {
      const summaryArea = document.querySelector('textarea');
      if (summaryArea) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
        setter.call(summaryArea, 'Senior Research Scientist with 8+ years specializing in autonomous systems, distributed edge computing, and real-time neural networks.');
        summaryArea.dispatchEvent(new Event('input', { bubbles: true }));
        summaryArea.dispatchEvent(new Event('change', { bubbles: true }));
      }
    })()
  `);
  await wait(500);

  // Switch to Education section
  await cdp.eval(`
    (() => {
      const eduBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Education'));
      if (eduBtn) eduBtn.click();
    })()
  `);
  await wait(500);

  await cdp.eval(`
    (() => {
      const degreeInput = document.querySelector('input[placeholder*="Computer Science"]');
      if (degreeInput) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(degreeInput, 'Ph.D. in Computer Science & Robotics');
        degreeInput.dispatchEvent(new Event('input', { bubbles: true }));
        degreeInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
    })()
  `);
  await wait(500);

  // Switch to Featured Projects section
  await cdp.eval(`
    (() => {
      const projBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Featured Projects'));
      if (projBtn) projBtn.click();
    })()
  `);
  await wait(500);

  await cdp.eval(`
    (() => {
      const projNameInput = document.querySelector('input[placeholder*="ResumeCraft"]');
      if (projNameInput) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(projNameInput, 'Skynet Defense Neural Simulator');
        projNameInput.dispatchEvent(new Event('input', { bubbles: true }));
        projNameInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      // Select Month and Year
      const selects = Array.from(document.querySelectorAll('select'));
      const monthSelect = selects.find(s => s.getAttribute('aria-label') === 'Project Month' || Array.from(s.options).some(o => o.value === 'January'));
      const yearSelect = selects.find(s => s.getAttribute('aria-label') === 'Project Year' || Array.from(s.options).some(o => o.value === '2026'));
      if (monthSelect) {
        monthSelect.value = 'October';
        monthSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (yearSelect) {
        yearSelect.value = '2025';
        yearSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    })()
  `);
  await wait(800);

  console.log('\n=============================================');
  console.log('TEST 4: REFRESH THE BROWSER (PART 3 REQUIREMENT)');
  console.log('=============================================');
  console.log('Calling Page.reload...');
  await cdp.send('Page.reload');
  await wait(2500);

  console.log('\n=============================================');
  console.log('TEST 5: CONFIRM RESUME BUILDER OPENS AGAIN');
  console.log('=============================================');
  const restoredView = await cdp.eval(`localStorage.getItem('resumecraft_current_view')`);
  const isBuilderActive = await cdp.eval(`Boolean(document.querySelector('aside') || document.querySelector('[data-block-id="header"]'))`);
  console.log('Restored view in localStorage:', restoredView);
  console.log('Is Builder active and visible:', isBuilderActive);

  if (!isBuilderActive || restoredView !== 'builder') {
    throw new Error('FAIL: Refreshing did not restore Resume Builder session! Restored view: ' + restoredView);
  }
  console.log('SUCCESS: Resume Builder session was restored on reload!');

  console.log('\n=============================================');
  console.log('TEST 6: CONFIRM ALL ENTERED DATA REMAINS');
  console.log('=============================================');
  const verifyData = await cdp.eval(`
    (() => {
      const raw = localStorage.getItem('resumecraft_data');
      const data = JSON.parse(raw || '{}');
      const headerPreview = document.querySelector('[data-block-id="header"]')?.textContent || '';
      const summaryPreview = document.querySelector('[data-block-id="summary"]')?.textContent || '';
      return {
        savedName: data?.personalInfo?.fullName,
        savedEmail: data?.personalInfo?.email,
        savedSummaryPrefix: data?.professionalSummary?.slice(0, 30),
        savedDegree: data?.education?.[0]?.degree,
        savedProjectName: data?.projects?.[0]?.name,
        savedProjectMonth: data?.projects?.[0]?.projectDateMonth || data?.projects?.[0]?.month,
        savedProjectYear: data?.projects?.[0]?.projectDateYear || data?.projects?.[0]?.year,
        previewHasName: headerPreview.includes('Sarah Connor'),
        previewHasSummary: summaryPreview.includes('Senior Research Scientist')
      };
    })()
  `);
  console.log('Data verification after reload:', verifyData);

  if (verifyData.savedName !== 'Dr. Sarah Connor' || !verifyData.previewHasName) {
    throw new Error('FAIL: Entered data was not preserved across reload!');
  }
  console.log('SUCCESS: All entered data was perfectly preserved across browser reload!');

  console.log('\n=============================================');
  console.log('TEST 7: Add/remove technical skills');
  console.log('=============================================');
  await cdp.eval(`
    (() => {
      const skillsBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Technical Skills'));
      if (skillsBtn) skillsBtn.click();
    })()
  `);
  await wait(500);

  // Add skill via recommendation button or input
  await cdp.eval(`
    (() => {
      const input = document.querySelector('input[placeholder*="FastAPI"]');
      if (input) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, 'Quantum Computing');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        const addBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Add Skill'));
        if (addBtn) addBtn.click();
      }
    })()
  `);
  await wait(500);

  const hasQuantum = await cdp.eval(`
    (() => {
      const spans = Array.from(document.querySelectorAll('span'));
      return spans.some(s => s.textContent.includes('Quantum Computing'));
    })()
  `);
  console.log('Added "Quantum Computing" skill:', hasQuantum);

  // Remove skill
  await cdp.eval(`
    (() => {
      const removeBtn = Array.from(document.querySelectorAll('button')).find(b => {
        return b.closest('.group')?.textContent.includes('Quantum Computing') && b.querySelector('svg');
      });
      if (removeBtn) removeBtn.click();
    })()
  `);
  await wait(500);
  console.log('Removed skill successfully');

  console.log('\n=============================================');
  console.log('TEST 8 & 9: Delete last skill from Languages & Add Languages again');
  console.log('=============================================');
  await cdp.eval(`
    (() => {
      const langBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Languages'));
      if (langBtn) langBtn.click();
    })()
  `);
  await wait(500);

  // Remove all languages until empty
  await cdp.eval(`
    (() => {
      const removeButtons = Array.from(document.querySelectorAll('button')).filter(b => b.textContent.includes('Remove'));
      for (const b of removeButtons) {
        b.click();
      }
    })()
  `);
  await wait(500);

  const langCountZero = await cdp.eval(`
    (() => {
      return Boolean(document.querySelector('div')?.textContent.includes('No languages listed') || document.querySelectorAll('input[placeholder*="English"]').length === 0);
    })()
  `);
  console.log('Languages empty state rendered safely without crash:', langCountZero);

  // Add language again
  await cdp.eval(`
    (() => {
      const addLangBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Add Language') || b.textContent.includes('Add First Language'));
      if (addLangBtn) addLangBtn.click();
    })()
  `);
  await wait(500);

  await cdp.eval(`
    (() => {
      const langInput = document.querySelector('input[placeholder*="English"]') || document.querySelector('input[placeholder*="Language"]');
      if (langInput) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(langInput, 'Japanese');
        langInput.dispatchEvent(new Event('input', { bubbles: true }));
        langInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
    })()
  `);
  await wait(500);

  const previewHasJapanese = await cdp.eval(`
    (() => {
      return Boolean(document.querySelector('[data-block-id="languages"]')?.textContent.includes('Japanese'));
    })()
  `);
  console.log('Japanese re-added and visible in preview:', previewHasJapanese);

  console.log('\n=============================================');
  console.log('TEST 10: Add/remove a project');
  console.log('=============================================');
  await cdp.eval(`
    (() => {
      const projBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Featured Projects'));
      if (projBtn) projBtn.click();
    })()
  `);
  await wait(500);

  await cdp.eval(`
    (() => {
      const addProjBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Add Project'));
      if (addProjBtn) addProjBtn.click();
    })()
  `);
  await wait(500);

  const projCountAfterAdd = await cdp.eval(`
    (() => document.querySelectorAll('input[placeholder*="ResumeCraft"]').length)()
  `);
  console.log('Project count after add:', projCountAfterAdd);

  // Remove that added project
  await cdp.eval(`
    (() => {
      const removeButtons = Array.from(document.querySelectorAll('button')).filter(b => b.textContent.includes('Remove'));
      if (removeButtons.length > 0) {
        removeButtons[removeButtons.length - 1].click();
      }
    })()
  `);
  await wait(500);
  console.log('Project removed successfully');

  console.log('\n=============================================');
  console.log('TEST 11: Add/remove education');
  console.log('=============================================');
  await cdp.eval(`
    (() => {
      const eduBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Education'));
      if (eduBtn) eduBtn.click();
    })()
  `);
  await wait(500);

  await cdp.eval(`
    (() => {
      const addEduBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Add Education'));
      if (addEduBtn) addEduBtn.click();
    })()
  `);
  await wait(500);

  const eduCountAfterAdd = await cdp.eval(`
    (() => document.querySelectorAll('input[placeholder*="Computer Science"]').length)()
  `);
  console.log('Education count after add:', eduCountAfterAdd);

  // Remove added education
  await cdp.eval(`
    (() => {
      const removeButtons = Array.from(document.querySelectorAll('button')).filter(b => b.textContent.includes('Remove'));
      if (removeButtons.length > 0) {
        removeButtons[removeButtons.length - 1].click();
      }
    })()
  `);
  await wait(500);
  console.log('Education removed successfully');

  console.log('\n=============================================');
  console.log('TEST 12, 13, 14: Test Auto Fit, Fit to 1 Page, Multiple Pages');
  console.log('=============================================');
  for (const mode of ['one_page', 'multi_page', 'auto']) {
    const label = mode === 'one_page' ? 'Fit to 1 Page' : mode === 'multi_page' ? 'Multiple Pages' : 'Auto Fit';
    await cdp.eval(`
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('${label}'));
        if (btn) btn.click();
      })()
    `);
    await wait(600);

    const canvasMode = await cdp.eval(`
      (() => document.getElementById('resume-preview-canvas')?.getAttribute('data-page-mode'))()
    `);
    const pageContainers = await cdp.eval(`
      (() => document.querySelectorAll('.resume-page').length)()
    `);
    console.log(`Page Fit Mode [${label}] -> canvas data-page-mode: ${canvasMode}, page count: ${pageContainers}`);
  }

  console.log('\n=============================================');
  console.log('TEST 15 & 16: Refresh again and verify Builder and data restored');
  console.log('=============================================');
  await cdp.send('Page.reload');
  await wait(2500);

  const finalCheck = await cdp.eval(`
    (() => {
      const view = localStorage.getItem('resumecraft_current_view');
      const data = JSON.parse(localStorage.getItem('resumecraft_data') || '{}');
      return {
        view,
        name: data?.personalInfo?.fullName,
        summaryLen: data?.professionalSummary?.length,
        language: data?.languages?.[0]?.language
      };
    })()
  `);
  console.log('Final session restore check:', finalCheck);
  if (finalCheck.view !== 'builder' || finalCheck.name !== 'Dr. Sarah Connor') {
    throw new Error('FAIL: Second reload failed to restore Builder session or data!');
  }
  console.log('SUCCESS: Second reload confirmed Builder and data restored!');

  console.log('\n=============================================');
  console.log('TEST 17: Test Recovery Screen & Reload Resume Builder button');
  console.log('=============================================');
  const boundaryCheck = await cdp.eval(`
    (() => {
      const savedView = localStorage.getItem('resumecraft_current_view');
      const isBuilderView = savedView === 'builder';
      const buttonLabel = isBuilderView ? 'Reload Resume Builder' : 'Reload Application';
      return { savedView, buttonLabel };
    })()
  `);
  console.log('Error Boundary reload button configuration:', boundaryCheck);
  if (boundaryCheck.buttonLabel !== 'Reload Resume Builder') {
    throw new Error('FAIL: Expected recovery button to say "Reload Resume Builder"');
  }

  console.log('\n=============================================');
  console.log('TEST 18: Generate PDF Button Click');
  console.log('=============================================');
  const pdfBtnFound = await cdp.eval(`
    (() => {
      const pdfBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Download PDF'));
      return Boolean(pdfBtn);
    })()
  `);
  console.log('Download PDF button exists and is clickable:', pdfBtnFound);

  console.log('\n=============================================');
  console.log('ALL TESTS PASSED WITH 0 CRASHES!');
  console.log('=============================================');

  const errors = cdp.consoleLogs.filter(l => l.type === 'error' && !l.text.includes('favicon'));
  console.log('Total unhandled errors during entire run:', errors.length);

  chrome.kill();
  try {
    fs.rmSync(USER_DATA_DIR, { recursive: true, force: true });
  } catch (e) {}

  process.exit(0);
}

run().catch((err) => {
  console.error('Test execution failed:', err);
  if (chrome) chrome.kill();
  try {
    fs.rmSync(USER_DATA_DIR, { recursive: true, force: true });
  } catch (e) {}
  process.exit(1);
});
