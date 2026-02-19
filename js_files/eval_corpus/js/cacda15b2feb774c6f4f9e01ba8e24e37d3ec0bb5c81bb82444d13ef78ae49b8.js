
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f7(a8, a9, a10) {

    const v12 = Symbol.dispose;

    const v14 = {

        [v12]() {

        },

    };

    using v15 = v14;

    const v30 = {

        [a8](a17, a18) {

        },

        [4]: a8,

        __proto__: BigInt64Array,

        set g(a20) {

        },

        105: 0,

        ...1172,

        ...a8,

        set b(a22) {

        },

        10000: 85,

        10: 1172,

        8: 1172,

        [9007199254740991](a24) {

        },

        set b(a26) {

        },

        [a8](a28, a29) {

        },

    };

    new Int8Array(4, a10);

    new Int32Array(v30, a9);

    new BigUint64Array();

    const v37 = new WeakMap();

    v37.delete(BigUint64Array);

    class C39 {

        static [WeakMap] = v37;

    }

    return BigInt64Array;

}

f7(0, f7, BigInt64Array);

f7();

%OptimizeFunctionOnNextCall(f7);

f7(0, 9007199254740991, BigInt64Array);