
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v11 = {

        [-4.671966345529839e+307](a5) {

            return -4.671966345529839e+307;

        },

        __proto__: -4.671966345529839e+307,

        set c(a9) {

            const v10 = {};

        },

    };

    return v11;

}

const v12 = f0();

f0();

const v14 = f0();

class C15 {

    [v14];

    #f;

    #p(a17) {

        v12.c;

        try {

            f0(this, a17);

        } catch(e20) {

        }

        return v12;

    }

    9 = v12;

    [f0] = v14;

    static e = v12;

}

new C15();

const v22 = new C15();

function f24(a25, a26) {

    function f28(a29) {

        f0();

        f0();

        %OptimizeFunctionOnNextCall(f0);

        f0(f0);

    }

    this.onmessage = f28;

    this[1329] = this;

}

const v37 = [v22,Worker];

new Worker(f24, { arguments: v37, type: "function" });

new Int8Array(138);

new Uint8Array(351, v22, Int8Array);

const v47 = {};

const v50 = new BigInt64Array(10);

v50.lastIndexOf(BigInt64Array);

new Uint8ClampedArray(108);

class C53 {

}

new C53();

class C55 {

}

function f56(a57, a58) {

    a58[16];

    return {};

}

class C61 {

    constructor(a63, a64) {

        f56(this, C55);

        %OptimizeFunctionOnNextCall(f56);

        f56(this, C55);

    }

}

new C61();