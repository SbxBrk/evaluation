
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {

    function f11(a12, a13, a14) {

        const v16 = Symbol.dispose;

        const v18 = {

            [v16]() {

            },

        };

        using v19 = v18;

        const v34 = {

            [a12](a21, a22) {

            },

            [4]: a12,

            __proto__: BigInt64Array,

            set g(a24) {

            },

            105: 0,

            ...1172,

            ...a12,

            set b(a26) {

            },

            10000: 85,

            10: 1172,

            8: 1172,

            [9007199254740991](a28) {

            },

            set b(a30) {

            },

            [a12](a32, a33) {

            },

        };

        v34.name = v34;

        new Int8Array(a3, a12, 9007199254740991);

        new Int32Array();

        const v40 = new WeakMap();

        class C41 {

            static [WeakMap] = v40;

        }

        C41.e = C41;

        return a2;

    }

    f11();

    f11(f1, a5, a4);

    %OptimizeFunctionOnNextCall(f11);

    f11(9007199254740991, 1172, BigInt64Array);

    return BigInt64Array;

}

f1();

f1();