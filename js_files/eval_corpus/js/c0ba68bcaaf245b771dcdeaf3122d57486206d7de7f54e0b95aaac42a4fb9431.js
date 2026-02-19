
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

    try { v20 = a12(v19, f11, C0, "valueOf", v19); } catch (e) {}

    a13 & a13;

    const v44 = {

        [a12](a23, a24) {

        },

        p(a26, a27) {

        },

        f: 0,

        [4]: a12,

        __proto__: BigInt64Array,

        set g(a29) {

        },

        105: 0,

        ...v20,

        ...a12,

        [Float32Array](a31, a32, a33, a34) {

        },

        h: Float32Array,

        set b(a36) {

            super[a36] = this;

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

        [9007199254740991](a38) {

        },

        type: "name",

        set b(a40) {

        },

        [a12](a42, a43) {

        },

        maxByteLength: 4,

    };

    let v45;

    try { v45 = v44.includes(); } catch (e) {}

    new Int8Array(5);

    new Int32Array(613);

    new BigUint64Array(36);

    const v55 = new WeakMap();

    v55.delete(Symbol);

    class C57 {

        set h(a59) {

        }

        static [WeakMap] = v55;

    }

    v45 ?? v45;

    return Int32Array;

}

f11();

f11(BigUint64Array);

%OptimizeFunctionOnNextCall(f11);

f11(85, f11, BigUint64Array);