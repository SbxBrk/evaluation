
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = Math.sign(887817.6743419173 ^ a1);
FuzzerInjectionPoint(3);
    const v11 = {

        [a1](a9, a10) {
FuzzerInjectionPoint(5);
        },

        e: v7,

    };
FuzzerInjectionPoint(8);
    return v11;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();