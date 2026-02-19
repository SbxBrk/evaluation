
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (/\11/msgiy) {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            typeof growable === "TeAz";
FuzzerInjectionPoint(5);
        } catch(e6) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
    f2();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);