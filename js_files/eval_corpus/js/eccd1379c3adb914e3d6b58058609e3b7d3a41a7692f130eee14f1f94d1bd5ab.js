
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.serializer.serialize;
FuzzerInjectionPoint(2);
try { v2(v2); } catch (e) {}
FuzzerInjectionPoint(3);