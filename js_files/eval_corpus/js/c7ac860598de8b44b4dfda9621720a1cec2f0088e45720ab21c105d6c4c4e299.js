
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        static {
FuzzerInjectionPoint(4);
            function f6() {
FuzzerInjectionPoint(5);
                return f0;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            function f7(a8) {
FuzzerInjectionPoint(8);
                return f7;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            Object.defineProperty(this, -2, { enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(11);
        }

        static {
FuzzerInjectionPoint(13);
            for (const v10 in this) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    return a3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0, f0, f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0(f0, f0, f0);