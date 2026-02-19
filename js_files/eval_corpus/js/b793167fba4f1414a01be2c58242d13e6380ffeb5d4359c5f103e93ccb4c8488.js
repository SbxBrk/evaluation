
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = Array(65537);
FuzzerInjectionPoint(2);
t0.length %= ("boolean").length;
FuzzerInjectionPoint(3);
const t2 = Array(43280);
FuzzerInjectionPoint(4);
t2[10222] = "copyWithin";
FuzzerInjectionPoint(5);
new BigInt64Array(638781084);
FuzzerInjectionPoint(6);