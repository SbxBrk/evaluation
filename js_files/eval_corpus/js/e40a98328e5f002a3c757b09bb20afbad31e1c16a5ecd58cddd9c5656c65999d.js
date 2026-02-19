
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ("63515").constructor;
FuzzerInjectionPoint(2);
const v2 = new t0();
FuzzerInjectionPoint(3);
d8.serializer.serialize(v2);
FuzzerInjectionPoint(4);