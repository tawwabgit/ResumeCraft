import React from 'react';
import ModernTemplate from './ModernTemplate';

/**
 * Single Template Renderer for ResumeCraft.
 * Uses the recruiter-approved Modern resume template as the single final design.
 */
export default function TemplateRenderer({ data }) {
  if (!data) return null;
  return <ModernTemplate data={data} />;
}
