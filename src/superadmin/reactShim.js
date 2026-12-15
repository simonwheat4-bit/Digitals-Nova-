// Single-instance React runtime shim so Vite-compiled Enterprise Super Admin components
// execute hooks inside the exact same React 18 instance initialized by the portal bundle.
const getRuntime = () => {
  if (typeof window !== 'undefined' && window.__DN_REACT_RUNTIME?.React) {
    return window.__DN_REACT_RUNTIME.React;
  }
  throw new Error('DigitalsNova Portal React runtime is not initialized yet.');
};

const R = new Proxy(
  {},
  {
    get(_target, prop) {
      const rt = getRuntime();
      if (prop === 'default' || prop === '__esModule') {
        return prop === '__esModule' ? true : rt;
      }
      return rt[prop];
    }
  }
);

export default R;
export const Children = (...args) => getRuntime().Children(...args);
export const Component = class ShimComponent {
  constructor(props, context) {
    const Base = getRuntime().Component;
    return Reflect.construct(Base, [props, context], new.target);
  }
};
export const Fragment = typeof window !== 'undefined' && window.__DN_REACT_RUNTIME?.JSX?.Fragment
  ? window.__DN_REACT_RUNTIME.JSX.Fragment
  : Symbol.for('react.fragment');
export const StrictMode = typeof window !== 'undefined' && window.__DN_REACT_RUNTIME?.React?.StrictMode
  ? window.__DN_REACT_RUNTIME.React.StrictMode
  : Symbol.for('react.strict_mode');
export const Suspense = typeof window !== 'undefined' && window.__DN_REACT_RUNTIME?.React?.Suspense
  ? window.__DN_REACT_RUNTIME.React.Suspense
  : Symbol.for('react.suspense');

export const cloneElement = (...a) => getRuntime().cloneElement(...a);
export const createContext = (...a) => getRuntime().createContext(...a);
export const createElement = (...a) => getRuntime().createElement(...a);
export const createRef = (...a) => getRuntime().createRef(...a);
export const forwardRef = (...a) => getRuntime().forwardRef(...a);
export const isValidElement = (...a) => getRuntime().isValidElement(...a);
export const lazy = (...a) => getRuntime().lazy(...a);
export const memo = (...a) => getRuntime().memo(...a);
export const startTransition = (...a) => getRuntime().startTransition(...a);
export const useCallback = (...a) => getRuntime().useCallback(...a);
export const useContext = (...a) => getRuntime().useContext(...a);
export const useDebugValue = (...a) => getRuntime().useDebugValue(...a);
export const useDeferredValue = (...a) => getRuntime().useDeferredValue(...a);
export const useEffect = (...a) => getRuntime().useEffect(...a);
export const useId = (...a) => getRuntime().useId(...a);
export const useImperativeHandle = (...a) => getRuntime().useImperativeHandle(...a);
export const useInsertionEffect = (...a) => getRuntime().useInsertionEffect(...a);
export const useLayoutEffect = (...a) => getRuntime().useLayoutEffect(...a);
export const useMemo = (...a) => getRuntime().useMemo(...a);
export const useReducer = (...a) => getRuntime().useReducer(...a);
export const useRef = (...a) => getRuntime().useRef(...a);
export const useState = (...a) => getRuntime().useState(...a);
export const useSyncExternalStore = (...a) => getRuntime().useSyncExternalStore(...a);
export const useTransition = (...a) => getRuntime().useTransition(...a);
