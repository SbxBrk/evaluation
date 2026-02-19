
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}

function f11(a12, a13, a14) {

    const v16 = Symbol.dispose;

    const v18 = {

        [v16]() {

        },

        [C2]: Float32Array,

        6: Symbol,

        [10000n]: Float32Array,

        __proto__: v16,

    };

    using v19 = v18;

    const v42 = {

        [a12](a21, a22) {

        },

        [4]: a12,

        set e(a24) {

        },

        ...Array,

        __proto__: BigInt64Array,

        set g(a26) {

        },

        105: 0,

        ...C2,

        ...a12,

        [Float32Array](a28, a29, a30, a31) {

        },

        set b(a33) {

        },

        10000: 85,

        10: 1172,

        [-2]: 4,

        ...C2,

        get a() {

            return this;

        },

        8: 1172,

        [9007199254740991](a36) {

        },

        set b(a38) {

        },

        [a12](a40, a41) {

        },

    };

    new Int8Array();

    new Int32Array(v42, 85, 4);

    new BigUint64Array();

    const v49 = new WeakMap();

    class C50 {

        static [WeakMap] = v49;

    }

    return v19;

}

f11(10000n, 4, f11(10000n, BigUint64Array, Float32Array));

%OptimizeFunctionOnNextCall(f11);

f11(f11, 10000n, BigUint64Array);