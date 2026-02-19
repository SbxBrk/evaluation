
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.serializer.deserialize;
FuzzerInjectionPoint(2);
try { v2.call(); } catch (e) {}
FuzzerInjectionPoint(3);