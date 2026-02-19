
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
const v3 = v1.values().__proto__;
FuzzerInjectionPoint(3);
const v4 = { 337015099: v3 };
FuzzerInjectionPoint(4);
d8.serializer.serialize(v4);
FuzzerInjectionPoint(5);