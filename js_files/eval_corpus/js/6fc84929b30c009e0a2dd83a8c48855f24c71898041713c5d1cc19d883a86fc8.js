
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
    class C15 {

        ["268435456"] = "268435456";

    }
FuzzerInjectionPoint(15);
    return BigInt64Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5(f5(4, f5, 9), 4, BigInt64Array);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
f5();