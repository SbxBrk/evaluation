
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v9 = {

        ["undefined"](a5, a6) {

            const v7 = { d: "undefined" };

            v7.__proto__;

            super[a5] = "undefined";

            return v7;

        },

        3: "undefined",

        d: "undefined",

        h: -9223372036854775808,

        __proto__: "undefined",

        g: "undefined",

    };

    return v9;

}

f0();

f0();

f0();

const v15 = new Float64Array(15);

new Uint32Array(1274);

new Int8Array(256);

const v22 = [];

class C23 {

    static #m() {

        const v25 = {};

        v25.e = this;

        const v26 = { ...v22, h: v22 };

        ([Int8Array]).unshift(Float64Array);

        function f32() {

            for (let v33 = 0; v33 < 5; v33++) {

            }

            return Array;

        }

        const v34 = Array();

        v34.toString = f32;

        try { v34.toString(); } catch (e) {}

        v26.e = this;

        const v38 = Number.isNaN(Math);

        function f40(a41) {

            const v42 = a41 >>> a41;

            const v47 = {

                [-4294967295](a44) {

                },

                set g(a46) {

                },

                __proto__: v25,

                e: v15,

                a: v38,

                ...v34,

                f: v34,

            };

            v47[65536] = v47;

            v47[65536] = v42;

            v47[65536] = v47;

            return f40;

        }

        for (let i50 = 0, i51 = 10; i50 < i51; i50++, i51--) {

            Number[2701895119];

            try {

                Array(15);

            } catch(e61) {

            }

        }

        v26.a = this;

        const v62 = {};

        v62.e = this;

        v62.a = this;

        v62.f = this;

        const v63 = {};

        v63.e = this;

        v63.a = this;

        v63.f = this;

        return v25;

    }

}

const v64 = new C23();

new C23();

new C23();

const v71 = new Date();

v71.getUTCDate();

new BigInt64Array(130);

let v76 = new WebAssembly.Tag({parameters: ["f64"]});

new Int8Array(9);

new Uint32Array(129);

const v91 = new Uint8ClampedArray(2);

const v94 = new Uint8ClampedArray(127);

Int8Array ^ -270;

v64[3] = Uint32Array;

let [v97,v98] = v91;

function F99(a101, a102) {

    if (!new.target) { throw 'must be called with new'; }

    this.h = 73;

    this.e = -270;

    this.a = a101;

}

new F99(-270, v94);

const v104 = new F99(127, v91);

new F99(19268, v104);

const v107 = new Int8Array(73);

new BigInt64Array(3720);

function f111(a112, a113) {

    const v115 = new Set();

    function f116() {

        let [v117] = v115;

        const v135 = {

            p(a119, a120) {

                function f125(a126, a127) {

                    a126[Symbol.toPrimitive] = f125;

                    const v133 = {

                        [a126]: a126,

                        d: WeakSet,

                        [WeakSet]: a127,

                        h: "Dpc",

                        p(a131, a132) {

                            return a126;

                        },

                        b: "undefined",

                        e: 5,

                        [a127]: WeakSet,

                    };

                    return a126;

                }

                f125(f125);

                return "Dpc";

            },

        };

        v135.p(v115);

        return f116;

    }

    f116();

    a112 >> a112;

    const v150 = {

        a: v107,

        h: Uint8ClampedArray,

        [BigInt64Array](a140, a141, a142, a143) {

            new Proxy(a141, {});

            return a143;

        },

        e: a113,

        get f() {

            return this;

        },

        defineProperty: f116,

        set c(a149) {

        },

    };

    return v150;

}

try { f111(v94, v94); } catch (e) {}

f111(73, 127);

const v153 = f111(127, 127);

v153.e = v153;

f111(73, 73);

function f155() {

    function f156(a157) {

        return f156;

    }

    let v158 = WebAssembly.JSTag;

    let v159 = new WebAssembly.Tag({parameters: ["f32", "f64", "f64", "f32", "f64", "f32", "f64", "f64"]});

    const v184 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x1F,

        0x05, 0x60, 0x00, 0x00, 0x60, 0x01, 0x6F, 0x01, 0x70, 0x60,

        0x00, 0x01, 0x6F, 0x60, 0x04, 0x7D, 0x7C, 0x7E, 0x7C, 0x00,

        0x60, 0x08, 0x7D, 0x7C, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x7D,

        0x00, 0x02, 0x31, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x73, 0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

        0x30, 0x5F, 0x76, 0x31, 0x35, 0x36, 0x00, 0x01, 0x07, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0D, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x35, 0x35,

        0x00, 0x02, 0x03, 0x02, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

        0x00, 0x0A, 0x05, 0x01, 0x00, 0x0D, 0x05, 0x02, 0x00, 0x03,

        0x00, 0x04, 0x06, 0x01, 0x00, 0x07, 0x0C, 0x02, 0x02, 0x77,

        0x30, 0x00, 0x02, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09,

        0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00,

        0x00, 0x01, 0x01, 0x01, 0x0A, 0xB3, 0x01, 0x01, 0xB0, 0x01,

        0x12, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01,

        0x7E, 0x01, 0x7E, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x01,

        0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7E, 0x01, 0x7D, 0x01,

        0x7F, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7C, 0x42, 0xF1, 0xFF,

        0xFF, 0xFF, 0x00, 0x21, 0x00, 0x42, 0xFF, 0xFF, 0xFF, 0xFF,

        0x03, 0x21, 0x01, 0x42, 0xE8, 0x07, 0x21, 0x02, 0x42, 0x81,

        0x80, 0x80, 0x80, 0x78, 0x21, 0x03, 0x42, 0x8F, 0x9C, 0x7D,

        0x21, 0x04, 0x42, 0x08, 0x21, 0x05, 0x43, 0x62, 0x13, 0x58,

        0xC3, 0x21, 0x06, 0x43, 0xB7, 0xFC, 0x18, 0xC4, 0x21, 0x07,

        0x43, 0x00, 0x00, 0x00, 0x80, 0x21, 0x08, 0x44, 0x00, 0x00,

        0x00, 0x00, 0x00, 0x00, 0xF8, 0x7F, 0x21, 0x09, 0x44, 0x00,

        0x00, 0x00, 0x00, 0x00, 0x00, 0x08, 0x40, 0x21, 0x0A, 0x44,

        0x57, 0xA2, 0xE1, 0xDD, 0x6D, 0x80, 0xEF, 0x3F, 0x21, 0x0B,

        0x06, 0x00, 0x19, 0x20, 0x00, 0x20, 0x04, 0x8A, 0x21, 0x0C,

        0x0B, 0x43, 0xAE, 0x06, 0xBE, 0x4E, 0x21, 0x0D, 0x20, 0x0D,

        0xA9, 0x21, 0x0E, 0x20, 0x05, 0xA7, 0x21, 0x0F, 0x20, 0x07,

        0xFC, 0x00, 0x21, 0x10, 0x20, 0x0B, 0x20, 0x0A, 0x20, 0x10,

        0x1C, 0x01, 0x7C, 0x21, 0x11, 0x0B,

    ])),

    { imports: {

        import_0_v156: f156,

        import_1_v155: f155,

    } });

    v184.exports.w0();

}

f155();

f155();

const v190 = gc?.constructor;

try { new v190(f155); } catch (e) {}

gc();