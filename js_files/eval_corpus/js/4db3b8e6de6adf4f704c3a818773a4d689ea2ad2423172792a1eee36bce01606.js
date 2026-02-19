
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = (14 < 14).constructor.prototype;
FuzzerInjectionPoint(2);
const v6 = String.fromCodePoint(65536);
FuzzerInjectionPoint(3);
const v9 = Array(17601);
FuzzerInjectionPoint(4);
v9[14774] = v3;
FuzzerInjectionPoint(5);
v9[8697] = v6;
FuzzerInjectionPoint(6);
JSON.stringify(v9);
FuzzerInjectionPoint(7);