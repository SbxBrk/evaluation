
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();

function f2(a3, a4) {

    class C5 {

    }

    function f12(a13, a14, a15) {

        const v17 = Symbol.dispose;

        const v19 = {

            [v17]() {

            },

        };

        using v20 = v19;

        a14 & a14;

        const v39 = {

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

            10: v1,

            [-2]: 4,

            ...C5,

            8: 1172,

            set b(a35) {

            },

            [a13](a37, a38) {

            },

        };

        new Int8Array(C5, 4, 4);

        new Int32Array();

        new BigUint64Array();

        const v46 = new WeakMap();

        v46.delete();

        class C48 {

            static [WeakMap] = v46;

        }

        return C5;

    }

    f12();

    %OptimizeFunctionOnNextCall(f12);

    f12(85, f12);

    return a4;

}

f2(BigUint64Array, v1);

f2(f2, v1);