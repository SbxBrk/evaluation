
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.44041989690778915,241089.54287492577,-1.4138255966369043e+307];
FuzzerInjectionPoint(2);
const v2 = constructor();
FuzzerInjectionPoint(3);
Object.defineProperty(v2, "g", { configurable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(4);
Object.defineProperty(v2, "g", { writable: true, value: v0 });
FuzzerInjectionPoint(5);