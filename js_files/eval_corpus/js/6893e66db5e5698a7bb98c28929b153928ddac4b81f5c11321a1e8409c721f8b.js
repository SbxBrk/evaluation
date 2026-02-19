
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (14).constructor.prototype;
FuzzerInjectionPoint(2);
const v5 = String.fromCodePoint(65536);
FuzzerInjectionPoint(3);
const v8 = Array(17601);
FuzzerInjectionPoint(4);
v8[14774] = v2;
FuzzerInjectionPoint(5);
v8[8697] = v5;
FuzzerInjectionPoint(6);
JSON.stringify(v8);
FuzzerInjectionPoint(7);