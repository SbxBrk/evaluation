
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = new Int32Array();
FuzzerInjectionPoint(2);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(3);
    const v16 = {

        [a10](a14, a15) {
FuzzerInjectionPoint(5);
        },

        f: a11,

        [4]: a12,

        __proto__: BigInt64Array,

        d: a12,

        ...v8,

    };
FuzzerInjectionPoint(12);
    return v16;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f9(4, f9, 85);
FuzzerInjectionPoint(15);
f9(1172);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(17);
f9();