
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = 887817.6743419173 ^ a1;
FuzzerInjectionPoint(3);
    const v7 = -v6;
FuzzerInjectionPoint(4);
    const v8 = Math.sign(v6);
FuzzerInjectionPoint(5);
    const v12 = {

        7: v7,

        [a1](a10, a11) {
FuzzerInjectionPoint(8);
        },

        e: v8,

    };
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();