
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(60);
FuzzerInjectionPoint(2);
Object.defineProperty(v3, 0, { writable: true, configurable: true, enumerable: true, value: -65535n });
FuzzerInjectionPoint(3);
v3["sort"]();
FuzzerInjectionPoint(4);