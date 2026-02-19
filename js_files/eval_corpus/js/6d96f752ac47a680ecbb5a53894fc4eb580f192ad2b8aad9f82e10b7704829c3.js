
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg.__proto__;
FuzzerInjectionPoint(2);
const v2 = v1.flags;
FuzzerInjectionPoint(3);
try { v2.replace(v1); } catch (e) {}
FuzzerInjectionPoint(4);