
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.preventExtensions(Int32Array);
FuzzerInjectionPoint(2);
const v5 = new Proxy(Int32Array, Reflect);
FuzzerInjectionPoint(3);
const v6 = { ...v5 };
FuzzerInjectionPoint(4);