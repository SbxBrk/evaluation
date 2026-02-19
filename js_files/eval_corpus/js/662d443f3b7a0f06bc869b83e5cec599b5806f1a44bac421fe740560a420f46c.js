
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigUint64Array(1148);
FuzzerInjectionPoint(2);
Object.defineProperty(v3, 129, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(3);
v3["sort"]();
FuzzerInjectionPoint(4);