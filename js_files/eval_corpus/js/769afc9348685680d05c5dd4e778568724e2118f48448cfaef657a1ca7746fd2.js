
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        class C6 {

            m(a8) {

            }

            n(a10, a11) {

            }

        }

        for (let i14 = 0, i15 = 10; i14 || i14, i14;) {

        }

        const v21 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        function f22() {

            return v21;

        }

        function f23(a24, a25) {

            const v26 = {};

            const v27 = v26 ? Uint8ClampedArray : v26;

            function F28(a30, a31, a32) {

                if (!new.target) { throw 'must be called with new'; }

            }

            return v27;

        }

        Math.E ??= Uint8ClampedArray;

        /\11/msgiy;

        return f0;

    }

    ("p").search(f4);

    return f4;

}

const v40 = new Worker(f0, { type: "function" });

v40.getMessage();