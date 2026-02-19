
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
Object.defineProperty(v2, 122, { value: 8 });
FuzzerInjectionPoint(3);
JSON.stringify(v2);
FuzzerInjectionPoint(4);