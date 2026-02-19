
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg.__proto__;
FuzzerInjectionPoint(2);
v1.flags.split(v1);
FuzzerInjectionPoint(3);