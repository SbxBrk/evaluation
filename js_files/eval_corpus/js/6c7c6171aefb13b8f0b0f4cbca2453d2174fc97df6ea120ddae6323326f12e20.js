
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(64);
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array(1148);
FuzzerInjectionPoint(3);
Object.defineProperty(v5, 129, { writable: true, configurable: true, enumerable: true, value: v2.join(64) });
FuzzerInjectionPoint(4);