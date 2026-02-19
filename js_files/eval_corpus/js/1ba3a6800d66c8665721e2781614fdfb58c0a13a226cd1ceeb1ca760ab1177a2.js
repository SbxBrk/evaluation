
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    2 = C2;

    9 = -0.0;

}
FuzzerInjectionPoint(5);
const v3 = new C2();
FuzzerInjectionPoint(6);
v3.includes(-0.0);