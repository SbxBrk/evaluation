
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        return 0.6605149937330983;

        function f6() {

            return f4;

        }

        [162419025,-5978,-4294967296];

        class C8 {

            static #p(a10, a11, a12) {

            }

            #n(a14, a15, a16, a17) {

                f6();

                C8();

            }

        }

        const v25 = {

            toString(a21, a22, a23, a24) {

                return a22;

            },

        };

        class C26 {

            m(a28) {

            }

        }

        const v29 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        const v30 = C26();

        try { v30.m(); } catch (e) {}

        return C8;

    }

    for (let v32 = 0; v32 < 5; v32++) {

        ("p").search(f4);

    }

    return f0;

}

const v37 = { type: "function" };

const v38 = new Worker(f0, v37);

v38.getMessage(f0, "function", "function", v37);