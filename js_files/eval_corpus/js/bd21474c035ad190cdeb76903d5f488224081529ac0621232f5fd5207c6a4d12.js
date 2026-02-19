
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.sign();
FuzzerInjectionPoint(3);
    const v7 = Number.isNaN(v5);
FuzzerInjectionPoint(4);
    const v11 = {

        [v7](a9, a10) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    function f12() {
FuzzerInjectionPoint(9);
        (8).resize(v5);
FuzzerInjectionPoint(10);
        return 8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
const v16 = f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v16, f0, f0);