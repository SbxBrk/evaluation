
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = (64598n).__proto__;
FuzzerInjectionPoint(2);
v2.valueOf = v2;
FuzzerInjectionPoint(3);
try { ("-14").substring(-1000000000.0, v2); } catch (e) {}
FuzzerInjectionPoint(4);