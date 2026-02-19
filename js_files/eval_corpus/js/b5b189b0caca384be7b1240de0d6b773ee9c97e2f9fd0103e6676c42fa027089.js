
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new BigUint64Array(256);
FuzzerInjectionPoint(2);
v5.fill(-2n, 15).reverse();
FuzzerInjectionPoint(3);
Object.defineProperty(v5, 129, { writable: true, configurable: true, enumerable: true, value: "1086" });
FuzzerInjectionPoint(4);
v5["sort"]();
FuzzerInjectionPoint(5);