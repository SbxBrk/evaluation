
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        class C3 {

            static set g(a5) {
FuzzerInjectionPoint(5);
            }

        }
FuzzerInjectionPoint(7);
        function f6() {
FuzzerInjectionPoint(8);
            C3.g ^= -6724;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f6();
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();