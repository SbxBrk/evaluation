
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v7 = 0;
FuzzerInjectionPoint(2);
v7--;
FuzzerInjectionPoint(3);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
    try { a10(1172, 1172, f9); } catch (e) {}
FuzzerInjectionPoint(5);
    a11 & a11;
FuzzerInjectionPoint(6);
    a12 != a12;
FuzzerInjectionPoint(7);
    const v22 = {

        [a10](a17, a18) {
FuzzerInjectionPoint(9);
        },

        p(a20, a21) {
FuzzerInjectionPoint(11);
            return a21;
FuzzerInjectionPoint(12);
        },

        f: v7,

        [4]: a10,

        __proto__: BigInt64Array,

        d: 85,

        ...4,

        b: a11,

        10000: 85,

        10: 1172,

        [v7]: 257,

        maxByteLength: 85,

        10000: BigInt64Array,

        maxByteLength: 4,

        a: 58,

    };
FuzzerInjectionPoint(27);
    let v23;
FuzzerInjectionPoint(28);
    try { v23 = v22.includes(); } catch (e) {}
FuzzerInjectionPoint(29);
    v23 ?? v23;
FuzzerInjectionPoint(30);
    v23 ?? v23;
FuzzerInjectionPoint(31);
    return a11;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f9(BigInt64Array, 58, 85);
FuzzerInjectionPoint(34);
f9(BigUint64Array);
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(36);
f9(1172, BigInt64Array, v7);