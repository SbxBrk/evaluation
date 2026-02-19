
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        static {
FuzzerInjectionPoint(4);
            for (const v6 in this) {
FuzzerInjectionPoint(5);
            }
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f0();
FuzzerInjectionPoint(11);
f0(v7, v7, v7);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();