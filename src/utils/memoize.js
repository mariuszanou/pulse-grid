export default function memoize(fn) {
  let lastArgs = null;
  let lastResult = null;

  return function (...args) {
    const isSame =
      lastArgs &&
      args.length === lastArgs.length &&
      args.every((arg, i) => arg === lastArgs[i]);

    if (isSame) {
      return lastResult;
    }

    lastArgs = args;
    lastResult = fn(...args);

    return lastResult;
  };
}
