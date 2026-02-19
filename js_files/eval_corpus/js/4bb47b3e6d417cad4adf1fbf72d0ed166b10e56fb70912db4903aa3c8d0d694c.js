
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a+)+(?:foo)*/uds;
FuzzerInjectionPoint(2);
const v3 = /abc?/musg.__proto__;
FuzzerInjectionPoint(3);
v3.e = v3;
FuzzerInjectionPoint(4);
v3.flags.replace(v0, 5);
FuzzerInjectionPoint(5);