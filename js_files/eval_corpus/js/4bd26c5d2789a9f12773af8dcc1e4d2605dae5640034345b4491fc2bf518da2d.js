
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    class C3 {

    }

    function f12(a13, a14, a15) {

        const v17 = Symbol.dispose;

        const v19 = {

            [v17]() {

            },

        };

        using v20 = v19;

        a14 & a14;

        const v41 = {

            [a13](a23, a24) {

            },

            [4]: a13,

            __proto__: BigInt64Array,

            set g(a26) {

            },

            105: 0,

            ...f12,

            ...a13,

            [Float32Array](a28, a29, a30, a31) {

            },

            set b(a33) {

            },

            10000: 85,

            10: 1172,

            [-2]: 4,

            ...C3,

            8: 1172,

            [9007199254740991](a35) {

            },

            set b(a37) {

            },

            [a13](a39, a40) {

            },

        };

        new Int8Array(a15, 85, 85);

        new Int32Array();

        new BigUint64Array();

        const v48 = new WeakMap();

        v48.delete(f12);

        class C50 {

            static [WeakMap] = v48;

        }

        return 4;

    }

    f12(85, 9007199254740991, f0);

    %OptimizeFunctionOnNextCall(f12);

    f12(85, f12);

    return 0;

}

f0();

f0();