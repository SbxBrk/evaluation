
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(249);
FuzzerInjectionPoint(2);
v2[56] = v2;
FuzzerInjectionPoint(3);
v2[123] = v2;
FuzzerInjectionPoint(4);
v2.sort();
FuzzerInjectionPoint(5);