
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(2);
v0[7] = v0;
FuzzerInjectionPoint(3);
new Int8Array(v0);
FuzzerInjectionPoint(4);