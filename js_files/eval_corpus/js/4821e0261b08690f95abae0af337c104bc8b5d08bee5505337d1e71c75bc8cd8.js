
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f11(a12, a13, a14) {

    const v16 = Symbol.dispose;

    const v18 = {

        [v16]() {

        },

    };

    using v19 = v18;

    let v20;

    try { v20 = a12(); } catch (e) {}

    const v43 = {

        [a12](a22, a23) {

        },

        p(a25, a26) {

            return BigInt64Array;

        },

        f: 0,

        [4]: a12,

        __proto__: BigInt64Array,

        set g(a28) {

        },

        105: 0,

        ...v20,

        ...a12,

        [Float32Array](a30, a31, a32, a33) {

        },

        h: Float32Array,

        set b(a35) {

        },

        10000: 85,

        10: 1172,

        b: "valueOf",

        e: v16,

        d: 4,

        [-2]: 4,

        ...C0,

        maxByteLength: 85,

        8: 1172,

        [9007199254740991](a37) {

        },

        type: "name",

        set b(a39) {

        },

        [a12](a41, a42) {

        },

    };

    try { v43.includes(0); } catch (e) {}

    const v46 = new WeakMap();

    class C47 {

        static [WeakMap] = v46;

    }

    function f48() {

        return 1172;

    }

    function f49() {

        return Symbol;

    }

    f48[Symbol] = f49;

    return v19;

}

f11("name", 4, BigInt64Array);

f11(BigUint64Array);

%OptimizeFunctionOnNextCall(f11);

f11();