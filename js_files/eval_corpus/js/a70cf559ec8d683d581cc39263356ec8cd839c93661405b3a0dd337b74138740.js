
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ("resize").constructor;

const t1 = "resize";

t1.b = t0("resize");

const v7 = Array();

v7[3] = 7;

const v12 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });

const v13 = new Uint8Array(v12);

v13.set(v7);

class C16 {

    constructor(a18) {

        class C19 {

        }

        try {

            const v31 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x10,

                0x02, 0x60, 0x00, 0x00, 0x60, 0x09, 0x7C, 0x7D, 0x7F, 0x7F,

                0x7C, 0x7F, 0x7D, 0x7D, 0x7D, 0x00, 0x03, 0x02, 0x01, 0x01,

                0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x0D, 0x03, 0x01, 0x00,

                0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30,

                0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x06, 0x01, 0x04, 0x00,

                0x08, 0x00, 0x0B,

            ])));

            v31.exports.w0();

        } catch(e34) {

            try { e34.is(); } catch (e) {}

        }

        const v39 = {

            type: "async",

            a: 1453,

            maxByteLength: 1453,

            a: 1453,

            ...v7,

            execution: "async",

            f: "async",

            type: "async",

            type: "major",

        };

    }

}

new C16(C16);

function f41() {

}

const v44 = new Int16Array(130);

function f45(a46, a47, a48) {

    const v49 = {};

}

v44.includes(130);