
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new BigInt64Array();
FuzzerInjectionPoint(2);
let v8 = 0;
FuzzerInjectionPoint(3);
const v9 = v8++;
FuzzerInjectionPoint(4);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(5);
    a12 ?? a12;
FuzzerInjectionPoint(6);
    const v16 = a12 ?? a12;
FuzzerInjectionPoint(7);
    v16 ?? v16;
FuzzerInjectionPoint(8);
    const v18 = a13 ?? a13;
FuzzerInjectionPoint(9);
    v18 ?? v18;
FuzzerInjectionPoint(10);
    const v20 = a14 ?? a14;
FuzzerInjectionPoint(11);
    v20 ?? v20;
FuzzerInjectionPoint(12);
    const v32 = {

        [a12](a23, a24) {
FuzzerInjectionPoint(14);
        },

        p(a26, a27) {
FuzzerInjectionPoint(16);
            return a14;
FuzzerInjectionPoint(17);
        },

        f: v8,

        get e() {
FuzzerInjectionPoint(20);
        },

        ..."-8",

        p(a30, a31) {
FuzzerInjectionPoint(23);
            return a30;
FuzzerInjectionPoint(24);
        },

        [4]: a12,

        __proto__: v6,

        d: 85,

        ...Int32Array,

        b: a13,

        10000: 85,

        10: 1172,

        [v8]: 257,

        c: Int32Array,

    };
FuzzerInjectionPoint(35);
    let v33;
FuzzerInjectionPoint(36);
    try { v33 = v32.includes(); } catch (e) {}
FuzzerInjectionPoint(37);
    v33 ?? v33;
FuzzerInjectionPoint(38);
    const v35 = v33 ?? v33;
FuzzerInjectionPoint(39);
    v35 ?? v35;
FuzzerInjectionPoint(40);
    return v32;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f11();
FuzzerInjectionPoint(43);
f11(BigUint64Array);
FuzzerInjectionPoint(44);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(45);
f11("-8", v9, Int32Array);