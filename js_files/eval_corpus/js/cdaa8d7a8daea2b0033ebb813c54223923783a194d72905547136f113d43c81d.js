
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(1000);
FuzzerInjectionPoint(2);
Object.defineProperty(v2, 0, { writable: true, configurable: true, value: 2071 });
FuzzerInjectionPoint(3);