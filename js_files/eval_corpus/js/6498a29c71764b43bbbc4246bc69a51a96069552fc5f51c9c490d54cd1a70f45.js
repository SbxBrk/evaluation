
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a+)+(?:foo)*/uds;
FuzzerInjectionPoint(2);
v0.lastIndex = v0;
FuzzerInjectionPoint(3);
/abc?/musg.flags.replace(v0);
FuzzerInjectionPoint(4);