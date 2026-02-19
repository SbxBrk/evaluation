
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,0.11092728968980459,-2.0];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v11 = new Int32Array(a4, a4, 4);
FuzzerInjectionPoint(4);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(5);
        const v19 = {

            [a13](a17, a18) {
FuzzerInjectionPoint(7);
            },

            f: a14,

            [4]: a15,

            __proto__: BigInt64Array,

            d: a15,

            ...v11,

        };
FuzzerInjectionPoint(14);
        return Int32Array;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f12(4, f12);
FuzzerInjectionPoint(17);
    const v22 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(18);
    let v23 = a4 ?? a4;
FuzzerInjectionPoint(19);
    v23--;
FuzzerInjectionPoint(20);
    const v28 = {

        [a4](a26, a27) {
FuzzerInjectionPoint(22);
        },

        b: v0,

        108: Uint16Array,

        e: v22,

    };
FuzzerInjectionPoint(27);
    return v28;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f3();
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(32);
f3();