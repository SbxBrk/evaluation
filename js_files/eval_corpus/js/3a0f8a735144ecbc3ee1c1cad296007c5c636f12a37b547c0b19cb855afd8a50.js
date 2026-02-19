
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array(Int8Array, Int8Array, Int8Array);
FuzzerInjectionPoint(2);
const v2 = v1.__proto__;
FuzzerInjectionPoint(3);
class C3 {

    99 = v2;

}
FuzzerInjectionPoint(6);
const v4 = new C3();
FuzzerInjectionPoint(7);
d8.serializer.serialize(v4);