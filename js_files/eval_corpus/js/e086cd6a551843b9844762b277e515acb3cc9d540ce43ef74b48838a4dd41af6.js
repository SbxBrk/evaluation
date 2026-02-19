
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigUint64Array(3.0);
FuzzerInjectionPoint(2);
const v5 = v4.fill(-2n);
FuzzerInjectionPoint(3);
Object.defineProperty(v4, 1, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(4);
v5["sort"]();
FuzzerInjectionPoint(5);