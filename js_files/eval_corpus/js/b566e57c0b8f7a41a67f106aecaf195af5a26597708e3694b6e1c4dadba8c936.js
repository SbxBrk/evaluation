
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Uint8Array.filter(Int8Array); } catch (e) {}

new Int32Array(64);

/8(a)\1/uiy;

/z(?<!a)/mvsiy;

/(?:ab)+\p{Changes_When_NFKC_Casefolded}+/mdvgiy;

class C12 {

}

function f13(a14, a15, a16) {

    const v17 = {};

}

-3.0 == -3.0;

215.08358290394244 + 215.08358290394244;

/h/mvy;

const v23 = /Fd1foo(?!bar)baz?/vg;

("g").sub();

("g").localeCompare(v23);

class C27 {

}

C27.name = C27;

new C27();

C27 ?? C27;

C27 ?? C27;

new C27();

const v32 = new C27();

v32[10];

Object.defineProperty(v32, "constructor", { writable: true, enumerable: true, value: f13 });

v32.constructor;

const v37 = {};

v37.g = v37;

function f38() {

    const v42 = {

        o(a40, a41) {

        },

    };

}

512 & 512;

function f47() {

    try { new Symbol(); } catch (e) {}

    const v50 = Symbol.dispose;

    Symbol.for(Symbol.for(v50.description).description);

    const v58 = {

        [v50]() {

        },

    };

    v58.b = v58;

    using v59 = v58;

    let v60 = -4294967295;

    v60++;

    function f62(a63, a64, a65, a66) {

        try { a64.call(-2.542852324939062); } catch (e) {}

        a65 - a65;

        a63 / a63;

        a66 >>> a66;

        return a64;

    }

    const v71 = f62(-2.0, f38, 512, -7.934380451229542e+307);

    v71.e = v71;

    let v72;

    try { v72 = new v71(); } catch (e) {}

    try { v72.constructor(); } catch (e) {}

    const v74 = { a: v60 };

    v74.b = v71;

    const v75 = v74.a;

    v75 != v75;

    const v77 = [536870912,4];

    v77.valueOf = f13;

    try { new Math(Int32Array); } catch (e) {}

    const v81 = v77 >> 45324;

    v81 & v81;

    const v83 = Math.log2();

    v83 | v83;

    const v85 = v74.a;

    v85 - v85;

    v85 === v85;

    -(v85 | v85);

    v74.b = v74;

    return v58;

}

f47.d = f47;

f47();

f47();

%OptimizeMaglevOnNextCall(f47);

f47();