
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    2 = -3;

}
FuzzerInjectionPoint(4);
new C2();
FuzzerInjectionPoint(5);
C2.__proto__ = Map;
FuzzerInjectionPoint(6);
for (const v4 in C2) {
FuzzerInjectionPoint(7);
}