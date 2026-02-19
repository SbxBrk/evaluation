
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(1);
FuzzerInjectionPoint(2);
Object.defineProperty(v2, 0, { writable: true, configurable: true, enumerable: true, value: Float32Array });
FuzzerInjectionPoint(3);