
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [65536];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        const v5 = Math.hypot(a3);
FuzzerInjectionPoint(5);
        const v14 = {

            m(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
                return a3;
FuzzerInjectionPoint(8);
            },

            1: f2,

            p(a12, a13) {
FuzzerInjectionPoint(11);
                return a3;
FuzzerInjectionPoint(12);
            },

            e: v5,

            127: v0,

        };
FuzzerInjectionPoint(16);
        return v14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f2();
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
gc();
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(25);
f1();