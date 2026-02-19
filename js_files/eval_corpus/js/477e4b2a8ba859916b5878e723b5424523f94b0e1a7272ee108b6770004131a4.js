
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Ei/mudsgi.__proto__;
FuzzerInjectionPoint(2);
const v2 = { e: v1 };
FuzzerInjectionPoint(3);
d8.serializer.serialize(v2);
FuzzerInjectionPoint(4);