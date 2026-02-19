
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array([51294,56574,-10,7,7]);
FuzzerInjectionPoint(2);
v2[0] = v2;
FuzzerInjectionPoint(3);
v2.toSorted();
FuzzerInjectionPoint(4);