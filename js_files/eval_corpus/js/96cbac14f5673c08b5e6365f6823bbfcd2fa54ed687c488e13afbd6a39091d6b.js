
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(2);
class C4 extends Set {

}
FuzzerInjectionPoint(4);
const v5 = new C4();
FuzzerInjectionPoint(5);
v5.add().add(v2);
FuzzerInjectionPoint(6);
const v8 = { [-2]: v5 };
FuzzerInjectionPoint(7);
const v10 = d8.serializer;
FuzzerInjectionPoint(8);
const t7 = v10.serialize;
FuzzerInjectionPoint(9);
v10.deserialize(t7(v8));