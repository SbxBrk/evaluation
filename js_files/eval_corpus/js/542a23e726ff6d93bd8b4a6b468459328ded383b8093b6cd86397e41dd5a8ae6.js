
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = Array(43280);
FuzzerInjectionPoint(2);
t0[10222] = "copyWithin";
FuzzerInjectionPoint(3);
new BigInt64Array(638781084);
FuzzerInjectionPoint(4);