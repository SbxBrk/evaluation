
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        static {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                ({"e":C4,} = this);
FuzzerInjectionPoint(6);
            } catch(e6) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    return a3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v7 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
const v8 = f0(f0, v7, v7);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v8, v7, f0);