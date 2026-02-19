
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(2);
    try { a9(1172, 1172, f8); } catch (e) {}
FuzzerInjectionPoint(3);
    const v13 = a10 & a10;
FuzzerInjectionPoint(4);
    a11 != a11;
FuzzerInjectionPoint(5);
    const v21 = {

        [a9](a16, a17) {
FuzzerInjectionPoint(7);
        },

        p(a19, a20) {
FuzzerInjectionPoint(9);
        },

        f: 0,

        [4]: a9,

        __proto__: BigInt64Array,

        d: 85,

        ...4,

        b: a10,

        10000: 85,

        10: v13,

        [0]: 257,

        maxByteLength: 85,

        10000: BigInt64Array,

        maxByteLength: 4,

        a: 58,

    };
FuzzerInjectionPoint(24);
    let v22;
FuzzerInjectionPoint(25);
    try { v22 = v21.includes(); } catch (e) {}
FuzzerInjectionPoint(26);
    v22 ?? v22;
FuzzerInjectionPoint(27);
    v22 ?? v22;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f8(BigInt64Array, 58, 85);
FuzzerInjectionPoint(30);
f8();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(32);
f8();
FuzzerInjectionPoint(33);
const v28 = [1073741824];
FuzzerInjectionPoint(34);
let v30 = 6;
FuzzerInjectionPoint(35);
with (11) {
FuzzerInjectionPoint(36);
    v30 -= v28;
FuzzerInjectionPoint(37);
}