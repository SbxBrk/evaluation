
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1621;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = new Float64Array(v0);
FuzzerInjectionPoint(4);
v3[378] = v3;
FuzzerInjectionPoint(5);
v3.sort();
FuzzerInjectionPoint(6);