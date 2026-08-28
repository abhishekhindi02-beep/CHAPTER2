import { useMemo } from 'react';
import katex from 'katex';

/**
 * MathTex component for authentic LaTeX rendering using KaTeX
 * @param {string} tex - LaTeX mathematical string
 * @param {boolean} displayMode - true for block display math, false for inline
 * @param {string} className - extra CSS classes
 */
export const MathTex = ({ tex, displayMode = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode,
        throwOnError: false
      });
    } catch (e) {
      console.error('KaTeX rendering error:', e);
      return `<span>${tex}</span>`;
    }
  }, [tex, displayMode]);

  if (displayMode) {
    return (
      <div 
        className={`my-3 overflow-x-auto text-center font-serif text-slate-800 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span 
      className={`inline-block px-1 font-serif text-slate-800 align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
