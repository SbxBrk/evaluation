
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = C1.propertyIsEnumerable("-9007199254740991", C1, C1, C1, C1).__proto__;
FuzzerInjectionPoint(4);
const v4 = { ..."-9007199254740991", 12: v3 };
FuzzerInjectionPoint(5);
d8.serializer.serialize(v4);