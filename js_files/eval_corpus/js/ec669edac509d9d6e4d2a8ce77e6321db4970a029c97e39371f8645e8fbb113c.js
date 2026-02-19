
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
const v3 = {};
FuzzerInjectionPoint(4);
(13n).constructor.asIntN(v3, v2);
FuzzerInjectionPoint(5);