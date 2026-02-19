
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        v1.flags;
FuzzerInjectionPoint(5);
        const v9 = {

            p(a7) {
FuzzerInjectionPoint(7);
                a4.arguments;
FuzzerInjectionPoint(8);
                return a3;
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        return v9;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f2(v1, f0);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();