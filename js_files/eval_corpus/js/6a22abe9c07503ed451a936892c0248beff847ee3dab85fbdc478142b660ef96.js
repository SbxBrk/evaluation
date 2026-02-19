
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(4);
FuzzerInjectionPoint(2);
v2.includes([Float64Array,Float64Array,Float64Array,Float64Array,Float64Array]);
FuzzerInjectionPoint(3);