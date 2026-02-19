
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    gc();
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return gc;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    let v6 = f5();
FuzzerInjectionPoint(7);
    class C7 {

        constructor(a9, a10) {
FuzzerInjectionPoint(9);
            f5();
FuzzerInjectionPoint(10);
        }

        static {
FuzzerInjectionPoint(12);
            v6 /= v6;
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
    return v6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v13 = f0(f0, f0);
FuzzerInjectionPoint(18);
f0(v13, v13);
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v13, f0);