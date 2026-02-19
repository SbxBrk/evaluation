
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty([-1000000000.0], 1073741825, { configurable: true, enumerable: true, value: Int32Array });
FuzzerInjectionPoint(2);
Math.log1p(6.619010073309314e+305);
FuzzerInjectionPoint(3);