
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = C0.propertyIsEnumerable(C0, C0, C0, C0).__proto__;
FuzzerInjectionPoint(4);
const v3 = { 12: v2 };
FuzzerInjectionPoint(5);
d8.serializer.serialize(v3);