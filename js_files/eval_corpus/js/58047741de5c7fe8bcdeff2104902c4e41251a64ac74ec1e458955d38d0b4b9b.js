
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(5);
FuzzerInjectionPoint(2);
v2[3] = v2;
FuzzerInjectionPoint(3);
new Int16Array(v2);
FuzzerInjectionPoint(4);