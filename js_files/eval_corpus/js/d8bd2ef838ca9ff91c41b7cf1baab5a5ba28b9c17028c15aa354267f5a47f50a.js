
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new constructor();
FuzzerInjectionPoint(2);
Object.defineProperty(v1, 9, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(3);