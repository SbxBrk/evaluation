
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v7 = { [1467691842n]: -65536n };

        class C8 {

            m(a10) {

            }

        }

        const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        const v12 = new C8();

        class C13 {

        }

        let v14;

        try { v14 = v12.m(); } catch (e) {}

        [v14];

    }

    for (let v16 = 0; v16 < 5; v16++) {

        ("p").search(f4);

    }

}

const v22 = new Worker(f0, { type: "function" });

v22.getMessage();