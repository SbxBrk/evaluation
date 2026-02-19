
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new BigInt64Array(1172);
FuzzerInjectionPoint(2);
let v7 = 0;
FuzzerInjectionPoint(3);
v7++;
FuzzerInjectionPoint(4);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(5);
    const v20 = {

        [a11](a15, a16) {
FuzzerInjectionPoint(7);
        },

        p(a18, a19) {
FuzzerInjectionPoint(9);
            return a13;
FuzzerInjectionPoint(10);
        },

        f: v7,

        [4]: a11,

        __proto__: v5,

        d: 85,

        ...Int32Array,

        b: a12,

        10000: 85,

        10: 1172,

        [v7]: 257,

        c: Int32Array,

    };
FuzzerInjectionPoint(22);
    try { v20.includes(); } catch (e) {}
FuzzerInjectionPoint(23);
    return v20;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f10();
FuzzerInjectionPoint(26);
f10(BigUint64Array);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(28);
f10();