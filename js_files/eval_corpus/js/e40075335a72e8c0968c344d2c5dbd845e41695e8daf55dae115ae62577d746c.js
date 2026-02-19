
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("pop").__proto__;
FuzzerInjectionPoint(2);
v1.lastIndexOf(v1);
FuzzerInjectionPoint(3);