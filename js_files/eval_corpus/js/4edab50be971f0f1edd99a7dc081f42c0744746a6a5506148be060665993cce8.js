
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 40327 !== 40327;
FuzzerInjectionPoint(2);
const v4 = Array(17601);
FuzzerInjectionPoint(3);
v4[12444] = v1;
FuzzerInjectionPoint(4);
JSON.stringify(v4);
FuzzerInjectionPoint(5);