
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array([-7,-9223372036854775807,8,-1364420982,268435440,0,51725,-10,-52205]);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(3984);
FuzzerInjectionPoint(3);
v5.set(v2);
FuzzerInjectionPoint(4);