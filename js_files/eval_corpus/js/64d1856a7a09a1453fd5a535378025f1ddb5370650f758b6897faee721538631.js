
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2.814193789850467;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
const v3 = (-2.2250738585072014e-308).toString(v1);
FuzzerInjectionPoint(4);
const v5 = new Date(-2.2250738585072014e-308);
FuzzerInjectionPoint(5);
v5.setFullYear(v3);
FuzzerInjectionPoint(6);