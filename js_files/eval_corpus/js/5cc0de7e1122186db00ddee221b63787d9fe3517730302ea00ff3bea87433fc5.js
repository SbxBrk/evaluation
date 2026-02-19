
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = (14 < 14).constructor.prototype;
FuzzerInjectionPoint(2);
const v6 = Array(17601);
FuzzerInjectionPoint(3);
v6[14774] = v3;
FuzzerInjectionPoint(4);
JSON.stringify(v6);
FuzzerInjectionPoint(5);