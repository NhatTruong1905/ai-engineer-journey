export const THEME_KEY = 'ai-engineer-journey:theme';
export const THEME_EVENT = 'journey-theme-change';
export type Theme = 'dark' | 'light';

// Runs before first paint. Keep this separate from learner state and backup v1.
export const themeBootstrap = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t==='light'){document.documentElement.dataset.theme='light';document.documentElement.classList.remove('dark')}}catch(e){}})()`;
