
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
class C2 extends Date {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
v3.setSeconds(v1);
FuzzerInjectionPoint(6);
v3.toJSON();