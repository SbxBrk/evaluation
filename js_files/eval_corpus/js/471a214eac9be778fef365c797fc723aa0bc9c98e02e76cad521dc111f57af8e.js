
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        const v5 = Math.min(a3, a3);
FuzzerInjectionPoint(4);
        v5 & v5;
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = f2(f2);
FuzzerInjectionPoint(8);
    const v13 = {

        p(a9, a10) {
FuzzerInjectionPoint(10);
            return eval();
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v14 = f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v14);