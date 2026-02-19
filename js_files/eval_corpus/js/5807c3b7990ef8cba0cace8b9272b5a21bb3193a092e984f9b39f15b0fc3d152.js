
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        constructor(a6) {
FuzzerInjectionPoint(4);
            super.e;
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    C4.d = C4;
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
const v9 = f0(f0, v8, f0);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v8, v8, v9);