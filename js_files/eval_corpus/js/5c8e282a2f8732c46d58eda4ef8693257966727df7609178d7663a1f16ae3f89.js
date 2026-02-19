
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.e = -65536;

}

const v3 = new F0();

const v4 = new F0();

const v5 = new F0();

function f9(a10, a11) {

    const v19 = {

        get a() {

            delete this[a10];

            return "toDateString";

        },

        get e() {

            return this[F0];

        },

        [a11]: v4,

        a: v5,

        __proto__: v4,

        b: F0,

        h: f9,

        5: f9,

        [a11]: a11,

        [v4]: a10,

        f: v5,

        g: a11,

    };

    return v19;

}

class C21 extends v4.constructor {

    #d = v5;

}

new C21();

function f23(a24, a25) {

    const v27 = v4[a25];

    v27 >= v27;

    let v29 = new WebAssembly.Global({ value: "i64", mutable: false }, -2056908801n);

    function f33(a34) {

        try { this.n(a34, this, a34, a25); } catch (e) {}

    }

    this.onmessage = f33;

    const v40 = new ArrayBuffer(31, { maxByteLength: 31 });

    new Float32Array(v40);

}

const v45 = [F0,v5];

new Worker(f23, { arguments: v45, type: "function" });

f9(f9(v3, 2n), 2n);

f9(F0, 4096n);

function f52(a53, a54) {

    function f55(a56) {

        Uint16Array(187);

        a53 + f52();

        return 187;

    }

    a53.onmessage = f55;

    return f55;

}

new Worker(f52, { type: "function" });