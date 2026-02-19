
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date(Date);
FuzzerInjectionPoint(2);
v1.toJSON();
FuzzerInjectionPoint(3);
class C3 extends Date {

}
FuzzerInjectionPoint(5);
const v4 = new C3(C3);
FuzzerInjectionPoint(6);
v4.getUTCFullYear();