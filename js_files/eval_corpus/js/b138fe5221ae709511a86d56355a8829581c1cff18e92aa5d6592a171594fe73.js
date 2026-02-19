
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(2);
    const v12 = {

        [Set](a10, a11) {
FuzzerInjectionPoint(4);
        },

        f: a7,

        [4]: a8,

        __proto__: BigInt64Array,

        d: a8,

        ...Int32Array,

    };
FuzzerInjectionPoint(11);
    v12[4];
FuzzerInjectionPoint(12);
    return BigInt64Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f5(4, f5, 9);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(17);
f5(Int32Array, 4, v14);