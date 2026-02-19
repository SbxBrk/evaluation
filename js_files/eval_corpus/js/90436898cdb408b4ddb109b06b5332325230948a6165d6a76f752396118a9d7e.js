
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.sin(Math);
FuzzerInjectionPoint(2);
class C3 extends Array {

    2 = v1;

}
FuzzerInjectionPoint(5);
const v4 = new C3();
FuzzerInjectionPoint(6);
const v5 = [3];
FuzzerInjectionPoint(7);
v4.indexOf(v5, v5);