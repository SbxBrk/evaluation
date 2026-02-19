
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return constructor();
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C5 extends f1 {

        4294967296;

    }
FuzzerInjectionPoint(8);
    new C5();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();