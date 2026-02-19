
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(2);
    const v18 = {

        [a9](a13, a14) {
FuzzerInjectionPoint(4);
        },

        p(a16, a17) {
FuzzerInjectionPoint(6);
            return 58;
FuzzerInjectionPoint(7);
        },

        f: 0,

        [4]: a9,

        __proto__: BigInt64Array,

        d: 85,

        ...4,

        b: a10,

        10000: 85,

        10: 1172,

        [0]: 257,

        maxByteLength: 85,

        10000: BigInt64Array,

        maxByteLength: 4,

        a: 58,

    };
FuzzerInjectionPoint(22);
    try { v18.includes(v18); } catch (e) {}
FuzzerInjectionPoint(23);
    return a11;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f8(BigInt64Array, 58, 85);
FuzzerInjectionPoint(26);
f8(BigUint64Array);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(28);
f8();