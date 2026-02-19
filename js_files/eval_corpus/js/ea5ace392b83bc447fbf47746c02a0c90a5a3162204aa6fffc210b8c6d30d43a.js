
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = d8.serializer;
FuzzerInjectionPoint(4);
try { v2.deserialize(C0); } catch (e) {}