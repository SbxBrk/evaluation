
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v5 = Array(256);
FuzzerInjectionPoint(4);
        function f6() {
FuzzerInjectionPoint(5);
            for (const v7 of v5) {
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f6();
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
    f1();
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    f1(f0);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);