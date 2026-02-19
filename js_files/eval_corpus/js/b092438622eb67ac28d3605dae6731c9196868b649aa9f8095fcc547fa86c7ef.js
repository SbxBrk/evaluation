
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array(2);

const v5 = new Uint32Array(69);

const v8 = new Uint8Array(7);

function f9(a10, a11) {

    const v15 = {

        ...v5,

        get a() {

            const v13 = { g: Uint32Array };

            this.toString(v5, this);

            return a11;

        },

        ...v8,

        ...v8,

    };

    return v15;

}

const v16 = f9(69, 7);

const v17 = f9(2, 69);

function F18(a20, a21, a22, a23) {

    if (!new.target) { throw 'must be called with new'; }

    this.c = Uint8Array;

    this.c = Uint8Array;

    this.a = a22;

}

new F18(v16, 69, 2, 69);

new F18(v17, v16);

const v26 = -Infinity;

class C29 {

    constructor(a31) {

        function f32() {

            function f34(a35) {

                try { a31(); } catch (e) {}

            }

            [-5.0,-333969.703537571,-1000000000000.0,0.17170040326518432];

            [0.0,0.975720022368676,1.2148502397210656e+307];

            [1.7185904069873662e+308,1e-15];

        }

        const v42 = [];

        const v43 = { type: "function" };

        v43.flushDenormals = v42;

        v43.flushDenormals = C29;

        new Worker(f32, v43);

    }

}

const v45 = new C29(C29);

const v46 = new C29("EPSILON");

function f47(a48, a49) {

    const v60 = {

        p(a51, a52) {

            function F53(a55, a56, a57) {

                if (!new.target) { throw 'must be called with new'; }

            }

            new F53(v26, v45, a48);

            new F53(v46, v46);

        },

    };

}

f47(C29);

[-17749,512];

class C63 {

}