
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(10);

new Uint8ClampedArray(4);

new Uint16Array(4096);

[2,4,-9007199254740991,2147483647,-9007199254740991,62047,10,-9223372036854775808,268435441];

[2,64,34416,2147483649,65537,-2147483647,-9223372036854775808,-9223372036854775808];

[512,-2147483648,-65536];

[0.8147313741382154,-5.0,1000.0,-3.0];

[-1.6108600536358342,-3.5147371844682196,-4.0,-4.0,-6.286388206301812,-6.935575975669934,-5.339707533647033,NaN,4.935379522151236e+307];

[20837.234906288213,2.0966715104145113];

new Set();

const v22 = new BigUint64Array(2459);

new BigInt64Array(1000);

new Int32Array(2039);

function F29() {

    if (!new.target) { throw 'must be called with new'; }

    this.d = this;

    this.d = -12;

}

const v32 = new F29();

const v33 = new F29();

const v34 = new F29();

class C35 {

}

const v36 = new C35();

function f38(a39) {

    const v43 = {

        e: a39,

        g: v34,

        68: v33,

        ...v32,

        valueOf() {

            return C35;

        },

        get h() {

            return v36;

        },

        get e() {

        },

        [a39]: F29,

        b: f38,

        b: undefined,

        ...a39,

        a: C35,

        c: undefined,

        536870912: F29,

        a: a39,

        1: v32,

        d: a39,

        h: v34,

    };

    function f45() {

    }

    const v48 = [];

    const v49 = { arguments: v48, type: "function" };

    v49.flushDenormals = f38;

    v49.flushDenormals = v49;

    new Worker(f45, v49);

    const v53 = {

        __proto__: null,

        n() {

            super.a &= this;

        },

    };

    return v43;

}

f38();

class C55 {

    constructor(a57, a58) {

        %OptimizeFunctionOnNextCall(f38);

        f38();

    }

}

new C55();

new C55();

const v63 = {};

v63.flavor = v22;

gc(v63);