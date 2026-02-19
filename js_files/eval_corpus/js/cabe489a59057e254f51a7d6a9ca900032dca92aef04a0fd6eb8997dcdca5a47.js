
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
class C1 {

    m() {
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(7);
    class C3 extends C1 {

        [C1];

    }
FuzzerInjectionPoint(10);
    new C3();
FuzzerInjectionPoint(11);
    new C3();
FuzzerInjectionPoint(12);
}