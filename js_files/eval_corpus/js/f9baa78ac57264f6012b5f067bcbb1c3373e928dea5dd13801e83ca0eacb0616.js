
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = Number();
FuzzerInjectionPoint(3);
    v3.toExponential(f0, f0, v3);
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        const v10 = Symbol.dispose;
FuzzerInjectionPoint(8);
        const v12 = {

            [v10]() {
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return Symbol;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f7(f0);
FuzzerInjectionPoint(15);
    f7();
FuzzerInjectionPoint(16);
    f7();
FuzzerInjectionPoint(17);
    "p" + 255;
FuzzerInjectionPoint(18);
    return a1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v18 = f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0(v18);