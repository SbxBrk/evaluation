
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2) {

    const v3 = [-15,-9007199254740990,-22017,4,-7206,-9];

    function f9(a10, a11, a12) {

        const v14 = Symbol.dispose;

        const v16 = {

            [v14]() {

            },

        };

        using v17 = v16;

        const v32 = {

            [a10](a19, a20) {

            },

            [4]: a10,

            __proto__: BigInt64Array,

            set g(a22) {

            },

            105: 0,

            ...1172,

            ...a10,

            set b(a24) {

            },

            [9007199254740991](a26) {

            },

            set b(a28) {

            },

            [a10](a30, a31) {

            },

        };

        Object.defineProperty(C0, 1024, { enumerable: true, set: Symbol });

        v3[C0] = a10;

        new Uint8ClampedArray();

        const v36 = new WeakMap();

        class C37 {

            static [WeakMap] = v36;

        }

        return BigInt64Array;

    }

    %OptimizeFunctionOnNextCall(f9);

    f9(4, C0, C0);

    return 4;

}

f1(C0);

f1(f1);