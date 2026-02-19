
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { __proto__: WeakMap };
FuzzerInjectionPoint(2);
constructor().SyntaxError.captureStackTrace(WeakMap);
FuzzerInjectionPoint(3);