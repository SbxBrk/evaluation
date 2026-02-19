
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([4294967296,-8,127,-9007199254740992,-9223372036854775807,10,-14]).indexOf;
FuzzerInjectionPoint(2);
v2.call(v2, -64724);
FuzzerInjectionPoint(3);