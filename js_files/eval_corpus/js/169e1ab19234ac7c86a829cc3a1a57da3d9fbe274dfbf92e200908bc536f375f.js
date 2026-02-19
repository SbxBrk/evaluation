
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new SharedArrayBuffer(C0);
FuzzerInjectionPoint(4);
const v3 = new C0();
FuzzerInjectionPoint(5);
const v5 = d8.serializer;
FuzzerInjectionPoint(6);
try { v5.serialize(v3, v2); } catch (e) {}