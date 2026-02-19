
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(122);
FuzzerInjectionPoint(2);
v2.fill();
FuzzerInjectionPoint(3);
JSON.stringify(v2);
FuzzerInjectionPoint(4);