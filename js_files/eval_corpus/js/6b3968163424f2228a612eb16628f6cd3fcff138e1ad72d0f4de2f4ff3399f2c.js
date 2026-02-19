
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.3957076064644093e+307,381768.58631313127,65972.85928066215];
FuzzerInjectionPoint(2);
const v3 = new SharedArrayBuffer(4008);
FuzzerInjectionPoint(3);
const v5 = new Uint8Array(v3);
FuzzerInjectionPoint(4);
v5[1000] -= v0;
FuzzerInjectionPoint(5);