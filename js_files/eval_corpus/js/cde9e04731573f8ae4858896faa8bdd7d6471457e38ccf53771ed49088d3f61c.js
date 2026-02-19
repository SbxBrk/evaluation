
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v5 = [536870912,4];

    const v6 = v5[1];

    const v10 = Date(268435439, 268435439).setUTCFullYear();

    new Int16Array(a1, 268435439, 257);

    const v14 = new Uint8ClampedArray(v10, 257, 268435439);

    v14.buffer **= 374;

    let v16 = 65536;

    v16--;

    const v19 = new Uint8ClampedArray({});

    new v19(Uint8ClampedArray, v14);

    v6.isError();

    Date.toLocaleTimeString();

    Uint32Array(374);

    function f25() {

        return f0;

    }

    function F26(a28, a29, a30) {

        if (!new.target) { throw 'must be called with new'; }

    }

    new F26(257, F26, 1084);

    const v32 = new F26(1084, f25, 1084);

    new F26(374, v32, 1084);

    class C34 {

    }

    C34.length = C34;

    const v35 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];

    const v53 = {

        n(a39, a40, a41, a42) {

            return 374;

        },

        [1]: 8,

        get a() {

            return v16;

        },

        __proto__: v35,

        toString(a45, a46, a47, a48) {

            return v19;

        },

        n() {

            WeakMap();

            super.b;

            return this;

        },

    };

    const v56 = {

        set b(a55) {

        },

        b: v5,

    };

    eval(a2);

    return f0;

}

new Worker(f0, { type: "function" });