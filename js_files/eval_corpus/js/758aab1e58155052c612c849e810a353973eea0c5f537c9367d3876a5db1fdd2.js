
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.serializer;
FuzzerInjectionPoint(2);
try { v2.deserialize(8); } catch (e) {}
FuzzerInjectionPoint(3);