
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array(Uint32Array);
FuzzerInjectionPoint(2);
const v4 = Array(122);
FuzzerInjectionPoint(3);
const v5 = { __proto__: v4 };
FuzzerInjectionPoint(4);
v5.pop(122, 122, v5);
FuzzerInjectionPoint(5);