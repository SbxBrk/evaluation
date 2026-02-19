
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array(Uint32Array);
FuzzerInjectionPoint(2);
class C3 extends Set {

}
FuzzerInjectionPoint(4);
const v4 = new C3();
FuzzerInjectionPoint(5);
v4.add(v1);
FuzzerInjectionPoint(6);
const v6 = { [-2]: v4 };
FuzzerInjectionPoint(7);
const v8 = d8.serializer;
FuzzerInjectionPoint(8);
const t7 = v8.serialize;
FuzzerInjectionPoint(9);
v8.deserialize(t7(v6));