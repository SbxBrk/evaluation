
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    function f6() {

        const v9 = { [1467691842n]: -65536n };

        class C10 {

        }

        const v13 = { maxByteLength: 268435440 };

        const v14 = new ArrayBuffer(268435440, ArrayBuffer);

        const v15 = new Int32Array(v14);

        Uint8Array.from(v15);

        class C18 {

            m(a20) {

            }

            static n(a22, a23, a24, a25) {

                this.__proto__ = BigInt64Array;

                const v28 = -0.0 ^ v13;

                a24 | a23;

                137212850 ^ v28;

                const v31 = {};

            }

        }

        const v32 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        const v33 = C18();

        class C34 {

        }

        let v35;

        try { v35 = v33.m(); } catch (e) {}

        [v35];

        return a3;

    }

    for (let v37 = 0; v37 < 5; v37++) {

        this.console.profile("p", a5);

        ("p").search(f6);

    }

    return a3;

}

const v46 = new Worker(f2, { type: "function" });

v46.getMessage();