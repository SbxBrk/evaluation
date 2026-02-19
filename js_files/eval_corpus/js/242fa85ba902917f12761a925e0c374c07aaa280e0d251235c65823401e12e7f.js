
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(64);
FuzzerInjectionPoint(2);
v2[1] = Float64Array;
FuzzerInjectionPoint(3);
v2[2] = 64;
FuzzerInjectionPoint(4);
v2[3] = v2;
FuzzerInjectionPoint(5);
v2["toSorted"]();
FuzzerInjectionPoint(6);