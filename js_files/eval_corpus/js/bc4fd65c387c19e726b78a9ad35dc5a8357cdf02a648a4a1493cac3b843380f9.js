
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(512);
FuzzerInjectionPoint(2);
const v6 = new BigInt64Array(1148);
FuzzerInjectionPoint(3);
Object.defineProperty(v6, 129, { writable: true, configurable: true, enumerable: true, value: v2.join(1) });
FuzzerInjectionPoint(4);