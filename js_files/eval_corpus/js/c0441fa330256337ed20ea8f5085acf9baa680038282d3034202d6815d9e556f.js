
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [185];
FuzzerInjectionPoint(2);
v1.toJSON = 185;
FuzzerInjectionPoint(3);
JSON.stringify(v1);
FuzzerInjectionPoint(4);