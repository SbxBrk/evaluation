
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.812183441143933,985315.9155150589,2.0,-0.004237010880142833,Infinity,-1000000000000.0,-3.0];

function f1(a2, a3, a4) {

    class C5 {

    }

    const v6 = [-15,-9007199254740990,-22017,4,-7206,-9];

    function f12(a13, a14, a15) {

        const v17 = Symbol.dispose;

        const v19 = {

            [v17]() {

            },

        };

        using v20 = v19;

        const v32 = {

            [a13](a22, a23) {

            },

            [4]: a13,

            __proto__: BigInt64Array,

            set g(a25) {

            },

            105: 0,

            ...1172,

            set b(a27) {

            },

            [9007199254740991](a29) {

            },

            set b(a31) {

            },

            4: v0,

            f: v6,

            1024: a13,

        };

        Object.defineProperty(C5, 1024, { enumerable: true, set: Symbol });

        v6[C5] = a13;

        new Uint8ClampedArray();

        class C36 {

            static [WeakMap] = a13;

        }

        return v17;

    }

    %OptimizeFunctionOnNextCall(f12);

    f12();

    return f1;

}

f1();

f1();