
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new BigInt64Array();
FuzzerInjectionPoint(2);
let v6 = 0;
FuzzerInjectionPoint(3);
const v7 = v6++;
FuzzerInjectionPoint(4);
const v9 = new Int32Array(4, 4, v6);
FuzzerInjectionPoint(5);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(6);
    const v20 = {

        [a11](a15, a16) {
FuzzerInjectionPoint(8);
        },

        p(a18, a19) {
FuzzerInjectionPoint(10);
            return a13;
FuzzerInjectionPoint(11);
        },

        f: a12,

        [4]: a13,

        __proto__: v4,

        d: a13,

        ...v9,

        b: a12,

        10000: 85,

        10: 1172,

        [v6]: 1172,

        c: Int32Array,

    };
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
f10(v7, 85, Int32Array);