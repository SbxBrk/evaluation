
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        class C6 {

            static {
FuzzerInjectionPoint(5);
                for (const v8 in this) {
FuzzerInjectionPoint(6);
                }
FuzzerInjectionPoint(7);
            }

        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v9 = f2();
FuzzerInjectionPoint(11);
    f2(v9, v9);
FuzzerInjectionPoint(12);
    Math.expm1();
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const t14 = f0();
FuzzerInjectionPoint(16);
t14();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();