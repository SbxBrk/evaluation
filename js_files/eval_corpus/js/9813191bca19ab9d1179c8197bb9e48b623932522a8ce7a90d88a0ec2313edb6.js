
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const v2 = d8.serializer;
FuzzerInjectionPoint(3);
const v3 = v2.__proto__;
FuzzerInjectionPoint(4);
const t3 = v2.serialize;
FuzzerInjectionPoint(5);
t3(v0, v3);
FuzzerInjectionPoint(6);