const getJsxRuntime = () => {
  if (typeof window !== 'undefined' && window.__DN_REACT_RUNTIME?.JSX) {
    return window.__DN_REACT_RUNTIME.JSX;
  }
  throw new Error('DigitalsNova Portal JSX runtime is not initialized yet.');
};

export const Fragment = Symbol.for('react.fragment');
export const jsx = (...args) => getJsxRuntime().jsx(...args);
export const jsxs = (...args) => getJsxRuntime().jsxs(...args);
