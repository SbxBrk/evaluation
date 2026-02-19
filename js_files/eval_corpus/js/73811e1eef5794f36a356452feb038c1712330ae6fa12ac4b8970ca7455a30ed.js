
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            typeof growable === "TeAz";
FuzzerInjectionPoint(5);
        } catch(e9) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
    eval();
FuzzerInjectionPoint(14);
    return f5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);