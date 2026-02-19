
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.serializer;
FuzzerInjectionPoint(2);
const t1 = v1.serialize;
FuzzerInjectionPoint(3);
const v3 = t1();
FuzzerInjectionPoint(4);
try { v1.deserialize(v3); } catch (e) {}
FuzzerInjectionPoint(5);