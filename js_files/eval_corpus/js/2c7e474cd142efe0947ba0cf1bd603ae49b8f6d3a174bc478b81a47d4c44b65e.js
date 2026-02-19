
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

}
FuzzerInjectionPoint(5);
const v3 = new C2();
FuzzerInjectionPoint(6);
v3.setMinutes(v3, v3);