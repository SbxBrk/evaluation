
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const t3 = v1.constructor;
FuzzerInjectionPoint(5);
const v3 = new t3();
FuzzerInjectionPoint(6);
const v4 = v3.constructor;
FuzzerInjectionPoint(7);
delete C0.name;
FuzzerInjectionPoint(8);
v4.bind();