
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Int32Array();
FuzzerInjectionPoint(2);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
    const v13 = {

        [Set](a11, a12) {
FuzzerInjectionPoint(5);
        },

        f: a8,

        [4]: a9,

        __proto__: BigInt64Array,

        d: a9,

        ...v5,

    };
FuzzerInjectionPoint(12);
    return a8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6(4, f6, 9);
FuzzerInjectionPoint(15);
const v15 = f6(v5, v5, v5);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
f6(f6, v15, v5);