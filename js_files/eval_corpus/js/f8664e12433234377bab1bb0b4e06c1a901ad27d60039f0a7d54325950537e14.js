
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 141 < 2275;
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v4 = new C3();
FuzzerInjectionPoint(5);
const t4 = v2.constructor;
FuzzerInjectionPoint(6);
const v6 = new t4();
FuzzerInjectionPoint(7);
JSON.stringify(C3, v4, v6);