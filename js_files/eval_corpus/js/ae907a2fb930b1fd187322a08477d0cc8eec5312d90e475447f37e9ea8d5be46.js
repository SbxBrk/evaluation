
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(Float64Array);
FuzzerInjectionPoint(2);
v2.includes(NaN);
FuzzerInjectionPoint(3);