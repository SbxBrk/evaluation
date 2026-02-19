
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        eval();
FuzzerInjectionPoint(4);
        class C4 {

            static {
FuzzerInjectionPoint(6);
                function f6() {
FuzzerInjectionPoint(7);
                    return Uint8ClampedArray++;
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
                f6();
FuzzerInjectionPoint(10);
                %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(11);
            }

        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();