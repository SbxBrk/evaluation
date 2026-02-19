
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = new Float32Array(v0);
FuzzerInjectionPoint(4);
v3[1] = v3;
FuzzerInjectionPoint(5);
v3.toSorted();
FuzzerInjectionPoint(6);