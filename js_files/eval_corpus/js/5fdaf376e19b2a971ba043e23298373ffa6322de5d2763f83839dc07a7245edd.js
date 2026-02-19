
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new ArrayBuffer(211);
FuzzerInjectionPoint(2);
const v4 = d8.serializer;
FuzzerInjectionPoint(3);
try { v4.deserialize(v2); } catch (e) {}
FuzzerInjectionPoint(4);