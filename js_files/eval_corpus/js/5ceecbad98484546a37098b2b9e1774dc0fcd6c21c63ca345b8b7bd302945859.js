
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {

    a4[0];

    const v12 = {

        a: a4,

        ..."d",

        f: "iA",

        __proto__: "f",

        b: "f",

        [a4](a7) {

            const t0 = "iA";

            t0["f"] = a4;

            const t2 = a4(this, "f", a7, "f");

            t2("d", "f", this, this);

            new this();

        },

    };

    return v12;

}

const v13 = f3("f");

const v14 = [];

f3(v13);

f3(v13);

("c").blink();

-2147483648;

function f26() {

}

for (let v27 = 0; v27 < 5; v27++) {

    v27 << v27;

    v27 + v27;

}

const v31 = Math.acosh();

function f32() {

}

function f34() {

    f32.call();

    ({ a: -4294967295 }).a;

}

%OptimizeMaglevOnNextCall(f34);

const v42 = new Int32Array(Math);

function f43(a44, a45, a46) {

    a46 ?? a46;

    a45.length;

    for (let v49 = 0; v49 < 25; v49++) {

        v49 >>> v49;

        let v51;

        try { v51 = ("55855").repeat(v31); } catch (e) {}

        v51.slice(v51);

    }

    return a45;

}

f43(4, f43);

const v54 = f43(v42, v42);

Int32Array.BYTES_PER_ELEMENT = Int32Array;

new Int32Array(Int32Array);

const v59 = [Int16Array,104];

try { v59.find(v59); } catch (e) {}

function F61() {

    if (!new.target) { throw 'must be called with new'; }

}

new F61();

function f64(a65) {

    function f67(a68) {

    }

    this.onmessage = f67;

    return f64;

}

try { f64.apply(f43, v54); } catch (e) {}

const v76 = [];

try { v76.find(); } catch (e) {}

const v78 = {

    arguments: v76,

    maxByteLength: 2147483648,

    5: f26,

    a: 2147483648,

    3: v14,

    d: -2.0,

    type: "function",

};

new Worker(f64, v78);