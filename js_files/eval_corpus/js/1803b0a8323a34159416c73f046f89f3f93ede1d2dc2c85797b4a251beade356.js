
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

function f1() {

    return v0;

}

function f2() {

    const v3 = %WasmArray();

    const v5 = new BigUint64Array();

    return v5;

}

const v7 = Symbol.iterator;

f1[v7] = f2;

function F8(a10, a11) {

    if (!new.target) { throw 'must be called with new'; }

    Object.defineProperty(this, "h", { writable: true, value: Symbol });

    this.a = v0;

    this.h = f1;

}

new F8(v0, v0);

const v13 = new F8(v0, f1);

const v14 = new F8(f1, f1);

v14.b = F8;

v14.b = v14;

let v18 = 64;

v18++;

try { new Int8Array(f1, F8, v13); } catch (e) {}

new Int8Array(v18);

try { new BigInt64Array(v13, "trimLeft", v13); } catch (e) {}

new BigInt64Array(1899);

function f27(a28, a29, a30) {

    a29.c = "d7";

    let v31;

    try { v31 = a28(v14, a29, a30); } catch (e) {}

    a30.arguments = a30;

    class C32 {

        static {

            this.d = this;

            function f34() {

                return f27;

            }

            function f35(a36) {

                return f35;

            }

            Object.defineProperty(this, -2, { enumerable: true, get: f34, set: f35 });

        }

        static {

            function f38() {

                return [f2,[v31,[F8,v0],this,v31]];

            }

            this[Symbol.toPrimitive] = f38;

            for (const v44 in this) {

                try { v44.charAt(this); } catch (e) {}

            }

        }

    }

    return a30;

}

function f46() {

    return "trimLeft";

}

function f47(a48) {

    (-2444n).toLocaleString();

}

Object.defineProperty(f27, "c", { configurable: true, get: f46, set: f47 });

const v51 = f27(f27, f27, f27);

v51.c = v51;

new Float32Array(4096);

function f55() {

    return f55;

}

function f56() {

    const v78 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x08,

        0x02, 0x60, 0x00, 0x01, 0x6F, 0x60, 0x00, 0x00, 0x02, 0x18,

        0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C,

        0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F, 0x76,

        0x35, 0x35, 0x00, 0x00, 0x03, 0x02, 0x01, 0x01, 0x04, 0x01,

        0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

        0x02, 0x77, 0x30, 0x00, 0x01, 0x09, 0x01, 0x00, 0x0A, 0xAF,

        0x01, 0x01, 0xAC, 0x01, 0x14, 0x01, 0x7E, 0x01, 0x7E, 0x01,

        0x7E, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7E, 0x01, 0x7E, 0x01,

        0x7E, 0x01, 0x7E, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7E, 0x01,

        0x7F, 0x01, 0x7D, 0x01, 0x6F, 0x01, 0x7F, 0x01, 0x7F, 0x01,

        0x7E, 0x01, 0x7C, 0x01, 0x7C, 0x42, 0xFF, 0xFF, 0xFF, 0xFF,

        0x03, 0x21, 0x00, 0x42, 0x81, 0x80, 0x80, 0x80, 0x78, 0x21,

        0x01, 0x42, 0x08, 0x21, 0x02, 0x43, 0x62, 0x13, 0x58, 0xC3,

        0x21, 0x03, 0x43, 0x00, 0x00, 0x00, 0x80, 0x21, 0x04, 0x42,

        0xE7, 0xB3, 0x01, 0x21, 0x05, 0x20, 0x05, 0xC3, 0x21, 0x06,

        0x42, 0xF5, 0x82, 0xB3, 0xE1, 0x79, 0x21, 0x07, 0x42, 0xB6,

        0x09, 0x21, 0x08, 0x44, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,

        0xF8, 0x7F, 0x21, 0x09, 0x20, 0x02, 0xBF, 0x21, 0x0A, 0x20,

        0x0A, 0xBD, 0x21, 0x0B, 0x20, 0x04, 0x20, 0x03, 0x5B, 0x21,

        0x0C, 0x20, 0x09, 0xB6, 0x21, 0x0D, 0x10, 0x00, 0x21, 0x0E,

        0x20, 0x0C, 0x67, 0x21, 0x0F, 0x20, 0x03, 0x20, 0x04, 0x5F,

        0x21, 0x10, 0x20, 0x00, 0x20, 0x01, 0x20, 0x10, 0x1C, 0x01,

        0x7E, 0x21, 0x11, 0x20, 0x0A, 0x9C, 0x21, 0x12, 0x20, 0x12,

        0x20, 0x09, 0xA1, 0x21, 0x13, 0x0B,

    ])),

    { imports: {

        import_0_v55: f55,

    } });

    const v79 = {};

    new BigUint64Array(325);

    const v83 = v78.exports;

    const v84 = v83?.w0;

    try { new v84(); } catch (e) {}

    const v86 = v83.w0(f56, v83);

    v86 ?? v86;

    return v86;

}

("d7").constructor;

delete this.d;

let {...v91} = this;

function f92(a93, a94, a95) {

    const v96 = a93.b;

    const v105 = {

        n(a98, a99) {

            function f100() {

                return this;

            }

            function f101(a102) {

                return a102;

            }

            const v104 = Symbol.toPrimitive;

            Object.defineProperty(this, v104, { configurable: true, get: f100, set: f101 });

            return v104;

        },

    };

    try { v96(); } catch (e) {}

    return a93;

}

const v107 = 1899 >>> 1899;

function f108() {

    const v109 = [4,-61572,9,1957989437,1073741824,128,-2];

    for (let v110 = 0; v110 < 5; v110++) {

        v107 & v110;

        v110 * v109;

    }

    return v109;

}

const v113 = f56(v107, 4096, v7);

v113 ?? v113;

const v115 = f56();

v115 ?? v115;

const v120 = { maxByteLength: 3721665499 };

function f123() {

    for (let v125 = 0; v125 < 5; v125++) {

        v125 - v125;

        const v127 = [-865879.4747004735];

        v127[Symbol.toPrimitive] = Symbol;

        function f129() {

            BigInt64Array ?? BigInt64Array;

            Set ?? Set;

            let v134;

            try {

            const t0 = -163530867;

            v134 = t0();

            } catch (e) {}

            v134 ?? v134;

            (-163530867).name;

            function f137() {

            }

            f137.d = f137;

            f137();

            %OptimizeMaglevOnNextCall(f137);

        }

        f129();

        f129();

        function f141(a142) {

            const v146 = {

                a: v125,

                ...v127,

                set a(a144) {

                    this[Symbol.toStringTag] = a144;

                    a144.description = Symbol;

                    super[a144] = this;

                },

            };

            v146[Symbol.toStringTag] = f141;

            v146.a = v146;

            const v148 = { 105: Symbol };

            v148.asyncDispose = v125;

            v148.asyncDispose = v148;

        }

        f141();

        const v150 = Symbol?.constructor;

        try { new v150(v127); } catch (e) {}

        try { new Symbol(); } catch (e) {}

        function f153() {

            for (let v154 = 0; v154 < 5; v154++) {

                Symbol["p" + v154] = v154;

            }

            ([4,-61572,9,1957989437,1073741824,128,-2])[Symbol.asyncIterator];

            return f153;

        }

        f153();

        %OptimizeMaglevOnNextCall(f153());

        f153();

        class C163 {

        }

        `e`;

    }

    Symbol();

    Symbol.for();

}

new SharedArrayBuffer(491, v120);

const v168 = gc();

v168 ?? v168;