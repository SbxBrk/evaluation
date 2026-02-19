
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2147483649;

function f3(a4) {

    const v9 = {

        [-4294967296](a6) {

            [...v1] = a6;

            a6 !== this;

            this.__proto__;

            return a4;

        },

        e: -268435456,

        a: -4294967296,

        g: a4,

        __proto__: v1,

        h: v1,

    };

    return v9;

}

f3(v1);

const v11 = f3(-268435456);

const v12 = f3(-4294967296);

const v13 = [v12,v11];

const v14 = [v13,v13,f3];

[v14,v14,v11,v14];

const v17 = new Set();

const v20 = new Uint8ClampedArray(127);

const v23 = new Int8Array(73);

new BigInt64Array(3720);

function f27(a28, a29) {

    const v30 = a28 >> a28;

    const v39 = {

        a: v23,

        h: Uint8ClampedArray,

        [BigInt64Array](a32, a33, a34, a35) {

            new Proxy(a33, {});

            return a35;

        },

        e: a29,

        c: v30,

        d: v12,

        f: v13,

        1: v17,

        [a29]: v23,

    };

    return v39;

}

try { f27(v20, v20); } catch (e) {}

f27(73, 127);

const v42 = f27(127, 127);

v42.e = v42;

f27(73, 73);

function f44() {

    function f45(a46) {

        return f45;

    }

    const v55 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

        0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

        0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

        0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x32,

        0x01, 0x30, 0x05, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7F, 0x01,

        0x7D, 0x01, 0x7E, 0x43, 0x62, 0x13, 0x58, 0xC3, 0x21, 0x00,

        0x0F, 0x43, 0x00, 0x00, 0xE0, 0x40, 0x21, 0x01, 0x20, 0x01,

        0xA9, 0x21, 0x02, 0x20, 0x01, 0x20, 0x00, 0x92, 0x21, 0x03,

        0x42, 0x06, 0x21, 0x04, 0x06, 0x00, 0x0F, 0x19, 0x0B, 0x0B,

    ])));

    v55.exports.w0();

}

f44();

f44();

const v61 = gc?.constructor;

try { new v61(f44); } catch (e) {}

gc();