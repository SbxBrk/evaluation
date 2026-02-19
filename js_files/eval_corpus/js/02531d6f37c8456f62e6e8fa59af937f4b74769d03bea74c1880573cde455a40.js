
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [263133549,3865,64,-268435456,-1073741824,-40568,8,-9,-6];
FuzzerInjectionPoint(2);
v0[5] = v0;
FuzzerInjectionPoint(3);
const v3 = new Float32Array(113);
FuzzerInjectionPoint(4);
v3.set(v0);
FuzzerInjectionPoint(5);
v3.toSorted();
FuzzerInjectionPoint(6);