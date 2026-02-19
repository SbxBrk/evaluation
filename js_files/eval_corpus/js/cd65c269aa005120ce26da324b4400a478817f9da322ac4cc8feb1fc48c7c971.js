
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
class C2 extends Date {

}
FuzzerInjectionPoint(4);
new C2(C2);
FuzzerInjectionPoint(5);
new C2(v1);