
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    (a5 & a5) / -6;

    return a5;

}

const v8 = f2();

f2(v8, v8, v8);

%OptimizeMaglevOnNextCall(f2);

f2();

class C13 {

    constructor(a15) {

        try { this["o"](this, "o", 43893, this, "o"); } catch (e) {}

    }

    static 171;

    1 = 43893;

    [-2] = 43893;

    static #h = 0.0301254463621925;

}

new C13(43893);

new C13(C13);

const v26 = [4294967296n,65537n,4294967296n,65537n];

try { v26.copyWithin(v26, 4294967296n); } catch (e) {}

const v28 = [65537n,v26];

const v29 = [9n];

class C30 {

    255;

    m(a32, a33, a34) {

        const v38 = ++a34;

        1.7098938920494855e+308 + v38;

        !a33;

        for (let v41 = 0; v41 < 81; v41++) {

            v41 &= C30;

        }

        super.h = v29;

        const v43 = Symbol.dispose;

        const v45 = {

            value: 4294967296n,

            [v43]() {

                return this;

            },

        };

        using v46 = v45;

        return Math.fround(v38);

    }

    static 1378212957 = 65537n;

    257;

    [v28] = 4294967296n;

}

const v48 = new C30();

const v49 = new C30();

v49[257] = v49;

const v50 = new C30();

function f51() {

    return v50;

}

const v52 = [-2147483649,-128,-9223372036854775807,-53467,42259,-55222,10,2147483649];

const v53 = {};

v53.e = v53;

function f54(a55) {

    v26 in a55;

    Object.defineProperty(v28, [a55,C30], { writable: true, get: f51 });

    const v64 = {

        o(a59, a60, a61, a62) {

            f54(a55);

            return a61;

        },

    };

}

const v65 = [2,5,-13,1,13,-4294967295,268435440,4294967297];

for (let v66 = 0; v66 < 5; v66++) {

    v65.__proto__ = v66;

}

function f67() {

    const v71 = new Proxy(BigInt64Array, {});

    const v73 = { __proto__: v71 };

    return f67;

}

f67();

f67();

[-991295982,-16];

1711072198 >> 1711072198;

const t80 = {};

t80[65536] = Uint32Array;

const v84 = BigInt(-0.0);

const v85 = v84 & v84;

v85 !== v85;

-2.2250738585072014e-308 >>> -2.2250738585072014e-308;

2.0 >>> 2.0;

try { ("minor").replaceAll(v85); } catch (e) {}

const v95 = {

    execution: "async",

    type: "minor",

    __proto__: BigInt,

    ...v50,

    a: 9n,

    2147483647: v52,

    b: v50,

};

let v96 = 257;

v96--;

[536870912,-10,-8,-4096,10];

const v100 = [2147483647,-34461,-14,536870887,-62781,-7,2108507276,-8,9007199254740991];

const v101 = [1073741824,-4294967296,1073741825,7];

Date();

v48.e = f54;

const t104 = "minor";

t104[2408] = f2;

v28.length;

v53[268435456] = 1000000000.0;

new Int8Array(1);

new Float64Array(3);

new BigUint64Array(10);

73 * 73;

function f116(a117, a118) {

    a117 - a117;

}

f116(73);

function f121() {

    function f122(a123) {

        for (const v124 of v101) {

        }

        delete v100?.length;

        return f122;

    }

    let v126 = new WebAssembly.Tag({parameters: ["f32", "f64", "f64", "f32", "f64", "f32", "f64", "f64"]});

    const v137 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x10,

        0x03, 0x60, 0x01, 0x7D, 0x01, 0x7C, 0x60, 0x04, 0x7D, 0x7C,

        0x7E, 0x7C, 0x00, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x02,

        0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x0D, 0x03, 0x01, 0x00,

        0x01, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30,

        0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x44, 0x01, 0x42, 0x06,

        0x01, 0x7E, 0x01, 0x7D, 0x01, 0x7C, 0x01, 0x7D, 0x01, 0x7C,

        0x01, 0x7C, 0x42, 0xE8, 0x07, 0x21, 0x00, 0x43, 0x62, 0x13,

        0x58, 0xC3, 0x21, 0x01, 0x44, 0x00, 0x18, 0x02, 0xD1, 0x1D,

        0xC2, 0x1A, 0x40, 0x21, 0x02, 0x20, 0x01, 0x06, 0x00, 0x21,

        0x03, 0x20, 0x02, 0x19, 0x20, 0x01, 0xBB, 0x21, 0x04, 0x20,

        0x01, 0x20, 0x04, 0x20, 0x00, 0x20, 0x02, 0x08, 0x00, 0x20,

        0x04, 0x0B, 0x21, 0x05, 0x0B,

    ])));

    const v138 = v137.exports;

    class C139 {

    }

    try { C139(); } catch (e) {}

    const v141 = v138.w0();

    v141 ?? v141;

}

try { f121(); } catch (e) {}