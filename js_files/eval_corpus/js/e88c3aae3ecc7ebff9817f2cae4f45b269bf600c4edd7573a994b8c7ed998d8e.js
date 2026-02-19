
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [64,64,64,64];
FuzzerInjectionPoint(2);
v3[7] = 64;
FuzzerInjectionPoint(3);
Reflect.preventExtensions(v3);
FuzzerInjectionPoint(4);
const v5 = { ...v3 };
FuzzerInjectionPoint(5);