
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = 256;
FuzzerInjectionPoint(2);
v3--;
FuzzerInjectionPoint(3);
const v5 = new BigUint64Array(v3);
FuzzerInjectionPoint(4);
v5.fill(-2n);
FuzzerInjectionPoint(5);
Object.defineProperty(v5, 129, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(6);
v5["sort"]();
FuzzerInjectionPoint(7);