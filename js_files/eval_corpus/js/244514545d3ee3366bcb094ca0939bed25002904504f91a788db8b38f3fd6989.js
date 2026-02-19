
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    2 = -1;

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
C1.__proto__ = v2;
FuzzerInjectionPoint(6);
for (const v3 in C1) {
FuzzerInjectionPoint(7);
}