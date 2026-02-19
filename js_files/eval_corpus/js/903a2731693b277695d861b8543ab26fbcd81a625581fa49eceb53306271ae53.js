
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
const v2 = { g: v1 };
FuzzerInjectionPoint(3);
d8.serializer.serialize(v2);
FuzzerInjectionPoint(4);