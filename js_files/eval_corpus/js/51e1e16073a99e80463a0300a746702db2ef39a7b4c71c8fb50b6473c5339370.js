
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-1315124322n,268435441,2147483649];
FuzzerInjectionPoint(2);
try { JSON.stringify(v3, v3, 2147483649); } catch (e) {}
FuzzerInjectionPoint(3);