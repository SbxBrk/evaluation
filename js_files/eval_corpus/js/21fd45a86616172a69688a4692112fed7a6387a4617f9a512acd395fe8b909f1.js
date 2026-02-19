
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
v2.add();
FuzzerInjectionPoint(5);
const v4 = { [-2]: v2 };
FuzzerInjectionPoint(6);
const v6 = d8.serializer;
FuzzerInjectionPoint(7);
const t6 = v6.serialize;
FuzzerInjectionPoint(8);
v6.deserialize(t6(v4));