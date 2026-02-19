
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        class C8 {

        }

        class C9 {

            constructor(a11, a12) {

                this(C8);

            }

        }

        v7.exports.w0();

        class C16 {

            constructor(a18) {

                try {

                    super.o();

                    super.b;

                } catch(e21) {

                }

            }

        }

        function f22() {

            for (let v23 = 0; v23 < 5; v23++) {

                new C16(f22);

            }

            return f0;

        }

        f22();

        f22();

        return f0;

    }

    %OptimizeFunctionOnNextCall(f4);

    f4();

    return a1;

}

const v28 = f0(f0, f0, f0);

f0(v28, v28, f0);