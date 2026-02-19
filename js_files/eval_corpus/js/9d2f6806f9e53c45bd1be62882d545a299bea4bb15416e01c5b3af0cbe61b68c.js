
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float64Array[2] = 4.3464615997113033e+307;
FuzzerInjectionPoint(2);
const v3 = new Float64Array(127);
FuzzerInjectionPoint(3);
v3.toSorted(v3.set(Float64Array));
FuzzerInjectionPoint(4);