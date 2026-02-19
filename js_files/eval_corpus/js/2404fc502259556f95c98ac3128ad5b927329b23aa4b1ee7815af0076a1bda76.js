
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}

function f7(a8, a9, a10) {

    a9.prototype = a9;

    a10 = 4;

    new Uint8ClampedArray(Uint8ClampedArray.length, 9007199254740991, a10);

    new BigUint64Array();

    new Uint32Array();

    const v18 = Symbol.dispose;

    const v20 = {

        [v18]() {

        },

        [C2]: Float32Array,

        6: Symbol,

    };

    using v21 = v20;

    const v44 = {

        [a8](a23, a24) {

        },

        set e(a26) {

        },

        set g(a28) {

        },

        [Float32Array](a30, a31, a32, a33) {

        },

        set b(a35) {

        },

        get a() {

            return BigUint64Array;

        },

        [9007199254740991](a38) {

        },

        set b(a40) {

        },

        [a8](a42, a43) {

        },

    };

    class C45 {

    }

    return v20;

}

f7(10000n, BigUint64Array);

f7(10000n, 4);

%OptimizeFunctionOnNextCall(f7);

f7(f7, 10000n);