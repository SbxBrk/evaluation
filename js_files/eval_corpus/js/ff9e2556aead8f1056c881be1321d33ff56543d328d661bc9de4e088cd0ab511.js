
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435456,9,-8,7,-45126];
FuzzerInjectionPoint(2);
v0[2] = v0;
FuzzerInjectionPoint(3);
const v2 = new Float32Array(v0);
FuzzerInjectionPoint(4);
v2.toSorted();
FuzzerInjectionPoint(5);