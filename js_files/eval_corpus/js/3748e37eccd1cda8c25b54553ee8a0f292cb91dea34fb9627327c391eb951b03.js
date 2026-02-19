
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9,39991,10];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(113);
FuzzerInjectionPoint(3);
v0[110] = v3;
FuzzerInjectionPoint(4);
v3.set(v0);
FuzzerInjectionPoint(5);
v3.toSorted();
FuzzerInjectionPoint(6);