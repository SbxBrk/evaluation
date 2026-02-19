
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new BigInt64Array();
FuzzerInjectionPoint(2);
let v9 = 0;
FuzzerInjectionPoint(3);
v9++;
FuzzerInjectionPoint(4);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(5);
    a13 ?? a13;
FuzzerInjectionPoint(6);
    a14 ?? a14;
FuzzerInjectionPoint(7);
    a15 ?? a15;
FuzzerInjectionPoint(8);
    const v25 = {

        [a13](a20, a21) {
FuzzerInjectionPoint(10);
        },

        p(a23, a24) {
FuzzerInjectionPoint(12);
            return a15;
FuzzerInjectionPoint(13);
        },

        f: v9,

        [4]: a13,

        __proto__: v7,

        d: 85,

        ...Int32Array,

        b: a14,

        10000: 85,

        10: 1172,

        [v9]: 257,

        c: Int32Array,

    };
FuzzerInjectionPoint(25);
    const v26 = v25?.c;
FuzzerInjectionPoint(26);
    try { new v26(-14, -14, 1073741824); } catch (e) {}
FuzzerInjectionPoint(27);
    try { v25.includes(); } catch (e) {}
FuzzerInjectionPoint(28);
    return v25;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f12();
FuzzerInjectionPoint(31);
f12(BigUint64Array);
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(33);
f12();