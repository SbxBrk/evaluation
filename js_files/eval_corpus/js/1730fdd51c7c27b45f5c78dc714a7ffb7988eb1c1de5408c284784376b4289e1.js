
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        function f5() {
FuzzerInjectionPoint(4);
            class C6 {

                constructor(a8, a9) {
FuzzerInjectionPoint(6);
                    eval();
FuzzerInjectionPoint(7);
                }

            }
FuzzerInjectionPoint(9);
            return C1;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f5();
FuzzerInjectionPoint(12);
        f5();
FuzzerInjectionPoint(13);
        %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(14);
        f5();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
try { new C1(C1, Uint8ClampedArray); } catch (e) {}