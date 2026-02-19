
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        class C8 {

            static {
FuzzerInjectionPoint(5);
                for (const v10 in this) {
FuzzerInjectionPoint(6);
                }
FuzzerInjectionPoint(7);
            }

        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
const v15 = f0();
FuzzerInjectionPoint(17);
v15 ?? v15;