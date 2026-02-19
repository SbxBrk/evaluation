
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "b";

function f3(a4, a5) {

    a5[2];

    const v17 = {

        e: v1,

        set c(a8) {

            this.e;

            Math.log(this);

            Math.pow(this, this);

            this ?? this;

            Math.trunc(a4);

            --v1;

        },

    };

    v17.h = v17;

    return v17;

}

const v18 = f3(v1, "127");

const v19 = f3(v1, v1);

const v20 = f3(v1, "127");

const v21 = ["2147483647",v19,v18,v20];

const v22 = [v20,v1];

[v22,v18,f3,"2147483647"];

function f24(a25, a26) {

    a25[3] = a25;

    a26.h;

    const v34 = {

        a: v22,

        __proto__: v1,

        b: v22,

        [a26]: v21,

        c: a25,

        3947: v19,

        set b(a29) {

            super[a29] = this;

        },

        toString(a31, a32) {

            a32 ?? a32;

            return a26;

        },

        h: a25,

        f: f3,

        g: f3,

        d: a26,

        e: v18,

        [a25]: "127",

    };

    return v34;

}

f24(v21, v19);

f24(v1, f24(v21, v1));

Uint16Array.prototype = Uint16Array;

Int32Array.d = Int32Array;

const v41 = gc?.constructor;

try { new v41(v21); } catch (e) {}

const v43 = gc();

v43 ?? v43;

gc();

Float64Array.BYTES_PER_ELEMENT = Float64Array;

const v47 = new Float64Array();

const v50 = ("function").padEnd("536870887");

try { v50.concat(v19); } catch (e) {}

let v52;

try { v52 = v50.sup(); } catch (e) {}

v52 ?? v52;

function f54(a55) {

    const v56 = {};

    try {

    } catch(e57) {

    }

    const v62 = {

        m(a59, a60, a61) {

        },

    };

    const v63 = v47.byteLength;

    v63 ^ v63;

    v63 != v63;

    function f67() {

        return { __proto__: "P", f: 1e-15 };

    }

    for (let v71 = 0; v71 < 25; v71++) {

        v71 >>> v71;

        try { ("p").search(f67); } catch (e) {}

        "p" + v71;

    }

    const v78 = ("function").normalize("NFD");

    try { v78.replace(v50, v78); } catch (e) {}

    const v80 = Symbol.dispose;

    const v84 = {

        [v80]() {

            const v82 = this?.toLocaleString;

            try { new v82(); } catch (e) {}

        },

    };

    v84.e = v84;

    using v85 = v84;

    try { new v78(); } catch (e) {}

    function f87() {

    }

    try { f87.apply(f87, Uint16Array); } catch (e) {}

    Set.d = Set;

    const v90 = /\u{12345}\u{23456}/dvi;

    v90.dotAll = v90;

    class C91 extends Set {

        [v90] = v90;

    }

    const v93 = v62[Symbol.match];

    new Int32Array(v93, v93, v63);

}

f54();

const v96 = [4,-61572,9,1957989437,1073741824,128,-2];

for (let v97 = 0; v97 < 5; v97++) {

    v97 / v97;

    const v99 = v96[v97];

    const v100 = v99 != v99;

    const v101 = v100 || v100;

    v101 && v101;

    const v103 = !v101;

    v103 && v103;

}

f54();

%OptimizeFunctionOnNextCall(f54);

f54();