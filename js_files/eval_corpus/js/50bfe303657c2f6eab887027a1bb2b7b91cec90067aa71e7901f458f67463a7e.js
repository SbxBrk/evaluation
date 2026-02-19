
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
v2[2] = v2;
FuzzerInjectionPoint(5);
const v3 = [3];
FuzzerInjectionPoint(6);
v2.indexOf(v3, v3);