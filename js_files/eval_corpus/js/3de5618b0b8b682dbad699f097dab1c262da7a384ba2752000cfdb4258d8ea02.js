
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-11,-9,4294967296,129,1958160030,1073741823,2097934060,129];
FuzzerInjectionPoint(2);
const v1 = [1,-49021];
FuzzerInjectionPoint(3);
v0[Symbol.matchAll] = v1;
FuzzerInjectionPoint(4);