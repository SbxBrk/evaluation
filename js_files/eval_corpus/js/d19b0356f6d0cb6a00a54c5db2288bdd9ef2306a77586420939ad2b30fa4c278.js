
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Set();
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        const v14 = {

            p(a8, a9) {
FuzzerInjectionPoint(6);
                const v11 = [];
FuzzerInjectionPoint(7);
                Reflect.apply(v5.keys, v5, v11);
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
        v14.p(v14, f6);
FuzzerInjectionPoint(11);
        v14["p"]();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f6();
FuzzerInjectionPoint(14);
    f6();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v20 = f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(v20, f0);