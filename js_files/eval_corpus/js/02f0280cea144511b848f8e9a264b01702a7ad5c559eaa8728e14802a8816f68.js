
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

class C1 {

    static #m() {

        const v3 = {};

        v3.e = this;

        const v4 = { ...v0, h: v0 };

        ([Int8Array]).unshift(Float64Array);

        function f10() {

            for (let v11 = 0; v11 < 5; v11++) {

            }

            return Array;

        }

        const v12 = Array();

        v12.toString = f10;

        try { v12.toString(); } catch (e) {}

        v4.e = this;

        Number.isNaN(Math);

        function f18(a19) {

            const v20 = a19 >>> a19;

            const v25 = {

                [-4294967295](a22) {

                },

                set g(a24) {

                },

            };

            v25[65536] = v25;

            v25[65536] = v20;

            v25[65536] = v25;

            return f18;

        }

        v4.a = this;

        const v26 = {};

        v26.e = this;

        v26.a = this;

        v26.f = this;

        const v27 = {};

        v27.e = this;

        v27.a = this;

        v27.f = this;

        return v3;

    }

}

const v28 = new C1();

new C1();

new C1();

const v35 = new Date();

v35.getUTCDate();

new BigInt64Array(130);

let v40 = new WebAssembly.Tag({parameters: ["f64"]});

new Int8Array(9);

new Uint32Array(129);

const v55 = new Uint8ClampedArray(2);

const v58 = new Uint8ClampedArray(127);

Int8Array ^ -270;

v28[3] = Uint32Array;

let [v61,v62] = v55;

function F63(a65, a66) {

    if (!new.target) { throw 'must be called with new'; }

    this.h = 73;

    this.e = -270;

    this.a = a65;

}

new F63(-270, v58);

const v68 = new F63(127, v55);

new F63(19268, v68);

const v71 = new Int8Array(73);

new BigInt64Array(3720);

function f75(a76, a77) {

    const v79 = new Set();

    function f80() {

        let [v81] = v79;

        const v99 = {

            p(a83, a84) {

                function f89(a90, a91) {

                    a90[Symbol.toPrimitive] = f89;

                    const v97 = {

                        [a90]: a90,

                        d: WeakSet,

                        [WeakSet]: a91,

                        h: "Dpc",

                        p(a95, a96) {

                            return a90;

                        },

                        b: "undefined",

                        e: 5,

                        [a91]: WeakSet,

                    };

                    return a90;

                }

                f89(f89);

                return "Dpc";

            },

        };

        v99.p(v79);

        return f80;

    }

    f80();

    a76 >> a76;

    const v114 = {

        a: v71,

        h: Uint8ClampedArray,

        [BigInt64Array](a104, a105, a106, a107) {

            new Proxy(a105, {});

            return a107;

        },

        e: a77,

        get f() {

            return this;

        },

        defineProperty: f80,

        set c(a113) {

        },

    };

    return v114;

}

try { f75(v58, v58); } catch (e) {}

f75(73, 127);

const v117 = f75(127, 127);

v117.e = v117;

f75(73, 73);

function f119() {

    function f120(a121) {

        return f120;

    }

    let v122 = WebAssembly.JSTag;

    let v123 = new WebAssembly.Tag({parameters: ["f32", "f64", "f64", "f32", "f64", "f32", "f64", "f64"]});

    const v143 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x1F,

        0x05, 0x60, 0x00, 0x00, 0x60, 0x01, 0x6F, 0x01, 0x70, 0x60,

        0x00, 0x01, 0x6F, 0x60, 0x04, 0x7D, 0x7C, 0x7E, 0x7C, 0x00,

        0x60, 0x08, 0x7D, 0x7C, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x7D,

        0x00, 0x02, 0x31, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72,

        0x74, 0x73, 0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F,

        0x30, 0x5F, 0x76, 0x31, 0x32, 0x30, 0x00, 0x01, 0x07, 0x69,

        0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0D, 0x69, 0x6D, 0x70,

        0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x31, 0x31, 0x39,

        0x00, 0x02, 0x03, 0x02, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70,

        0x00, 0x0A, 0x05, 0x01, 0x00, 0x0D, 0x05, 0x02, 0x00, 0x03,

        0x00, 0x04, 0x06, 0x01, 0x00, 0x07, 0x0C, 0x02, 0x02, 0x77,

        0x30, 0x00, 0x02, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00, 0x09,

        0x0D, 0x01, 0x02, 0x00, 0x41, 0x00, 0x0B, 0x00, 0x05, 0x00,

        0x00, 0x01, 0x01, 0x01, 0x0A, 0x87, 0x01, 0x01, 0x84, 0x01,

        0x0D, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E, 0x01,

        0x7E, 0x01, 0x7E, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x01,

        0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7E, 0x42, 0xF1, 0xFF,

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

        0x0B, 0x0B,

    ])),

    { imports: {

        import_0_v120: f120,

        import_1_v119: f119,

    } });

    v143.exports.w0();

}

f119();

f119();

const v149 = gc?.constructor;

try { new v149(f119); } catch (e) {}

gc();