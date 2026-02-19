
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    (a2 | 887817.6743419173) | a2;
FuzzerInjectionPoint(3);
    const v10 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(4);
    const v14 = {

        [a2](a12, a13) {
FuzzerInjectionPoint(6);
        },

        e: v10,

    };
FuzzerInjectionPoint(9);
    return v14;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v16 = f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(f1, Int32Array, v16);