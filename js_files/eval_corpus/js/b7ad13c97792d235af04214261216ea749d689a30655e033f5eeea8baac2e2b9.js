
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

        g;

    }
FuzzerInjectionPoint(5);
    new C1();
FuzzerInjectionPoint(6);
    new C1();
FuzzerInjectionPoint(7);
    const v4 = new C1();
FuzzerInjectionPoint(8);
    gc();
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();