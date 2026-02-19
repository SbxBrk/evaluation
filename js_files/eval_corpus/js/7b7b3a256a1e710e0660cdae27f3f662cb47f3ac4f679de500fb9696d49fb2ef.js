
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = { [-2]: v2 };
FuzzerInjectionPoint(5);
const v5 = d8.serializer;
FuzzerInjectionPoint(6);
const t5 = v5.serialize;
FuzzerInjectionPoint(7);
v5.deserialize(t5(v3));