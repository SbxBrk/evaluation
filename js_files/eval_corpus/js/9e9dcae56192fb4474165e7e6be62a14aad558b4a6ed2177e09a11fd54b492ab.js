
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(3);
        a6++;
FuzzerInjectionPoint(4);
        const v13 = {

            [a6](a11, a12) {
FuzzerInjectionPoint(6);
            },

        };
FuzzerInjectionPoint(8);
        v13.includes = a6;
FuzzerInjectionPoint(9);
        try { v13.includes(); } catch (e) {}
FuzzerInjectionPoint(10);
        return 85;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f5(85);
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v17 = f0();
FuzzerInjectionPoint(17);
f0(v17, v17, f0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();