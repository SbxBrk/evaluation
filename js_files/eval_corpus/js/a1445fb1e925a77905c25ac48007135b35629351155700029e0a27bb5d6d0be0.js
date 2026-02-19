
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = Number.isNaN(Math.sign());
FuzzerInjectionPoint(3);
    const v11 = {

        [v7](a9, a10) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(10);
const v13 = f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v12, v13, f0);