
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigUint64Array(256);
FuzzerInjectionPoint(2);
v4.fill(-2n);
FuzzerInjectionPoint(3);
Object.defineProperty(v4, 129, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(4);
v4["sort"]();
FuzzerInjectionPoint(5);