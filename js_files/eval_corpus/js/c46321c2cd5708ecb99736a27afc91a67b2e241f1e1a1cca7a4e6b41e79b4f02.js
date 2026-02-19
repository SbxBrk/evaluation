
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    class C3 {

        static {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                ({"e":C3,} = this);
FuzzerInjectionPoint(6);
            } catch(e5) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v6 = f0(f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v6, f0);