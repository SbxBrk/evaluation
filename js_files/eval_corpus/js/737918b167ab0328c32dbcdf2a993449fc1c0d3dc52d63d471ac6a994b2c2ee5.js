
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = Math.sign(24.94920902602712 & a1);
FuzzerInjectionPoint(3);
    const v11 = {

        [a1](a9, a10) {
FuzzerInjectionPoint(5);
        },

        e: v7,

    };
FuzzerInjectionPoint(8);
    return 24.94920902602712;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v12, f0, f0);