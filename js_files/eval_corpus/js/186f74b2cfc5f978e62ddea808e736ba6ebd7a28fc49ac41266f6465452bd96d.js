
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = C0.bind(C0, C0, C0);
FuzzerInjectionPoint(4);
const v2 = new C0();
FuzzerInjectionPoint(5);
v2 instanceof v1;