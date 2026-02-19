
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

class C3 {

}

function f7(a8, a9, a10) {

    a9.prototype = a9;

    a10 = 4;

    Uint8ClampedArray.length;

    new Uint8ClampedArray();

    new Uint32Array(a10, 4, a10);

    const v17 = Symbol.dispose;

    const v19 = {

        [v17]() {

        },

        [C3]: Float32Array,

        6: Symbol,

    };

    using v20 = v19;

    const v43 = {

        [a8](a22, a23) {

        },

        set e(a25) {

        },

        set g(a27) {

        },

        [Float32Array](a29, a30, a31, a32) {

        },

        set b(a34) {

        },

        get a() {

            return this;

        },

        [9007199254740991](a37) {

        },

        set b(a39) {

        },

        [a8](a41, a42) {

        },

    };

    class C44 {

    }

    return C0;

}

f7(10000n, C0);

f7(10000n, 4);

%OptimizeFunctionOnNextCall(f7);

f7(f7, 10000n);