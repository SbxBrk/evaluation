
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(2);
    try { a10(85, 85, a10); } catch (e) {}
FuzzerInjectionPoint(3);
    const v14 = a11 >>> a11;
FuzzerInjectionPoint(4);
    const v15 = a12 - a12;
FuzzerInjectionPoint(5);
    const v23 = {

        [a10](a17, a18) {
FuzzerInjectionPoint(7);
        },

        p(a20, a21) {
FuzzerInjectionPoint(9);
        },

        f: 0,

        [4]: a10,

        __proto__: BigInt64Array,

        get e() {
FuzzerInjectionPoint(14);
            return this;
FuzzerInjectionPoint(15);
        },

        d: 85,

        ...4,

        b: a11,

        10000: 85,

        10: 1172,

        [0]: 257,

        maxByteLength: 85,

        10000: BigInt64Array,

        maxByteLength: 4,

        a: 58,

        [v14]: a12,

        c: -46702,

        h: BigUint64Array,

        [BigInt64Array]: a12,

        e: v15,

    };
FuzzerInjectionPoint(32);
    try { v23.includes(); } catch (e) {}
FuzzerInjectionPoint(33);
    return a12;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f9();
FuzzerInjectionPoint(36);
f9(BigUint64Array);
FuzzerInjectionPoint(37);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(38);
f9(257, 58, BigInt64Array);