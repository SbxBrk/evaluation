
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

let v2;

try { v2 = ("valueOf").toString("valueOf", "valueOf", "valueOf", "valueOf", "valueOf"); } catch (e) {}

function f10(a11, a12, a13) {

    const v15 = Symbol.dispose;

    v15.description;

    Symbol.for(a13);

    const v19 = {

        [v15]() {

        },

    };

    using v20 = v19;

    v20.a = v2;

    const v40 = {

        [a11](a22, a23) {

        },

        [4]: a11,

        __proto__: BigInt64Array,

        set g(a25) {

        },

        105: 0,

        ...C0,

        ...a11,

        [Float32Array](a27, a28, a29, a30) {

        },

        set b(a32) {

        },

        10000: 85,

        10: 1172,

        [-2]: 4,

        [9007199254740991](a34) {

        },

        set b(a36) {

        },

        [a11](a38, a39) {

        },

    };

    const v42 = new WeakMap();

    class C43 {

        static [WeakMap] = v42;

    }

    return 85;

}

const v44 = f10();

f10(4, v44, v44);

%OptimizeFunctionOnNextCall(f10);

f10(85, 4, C0);