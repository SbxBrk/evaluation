
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 16;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
BigInt["asIntN"](v0, 1721327078n);
FuzzerInjectionPoint(4);