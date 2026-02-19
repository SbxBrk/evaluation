
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [11460,127,127,-3,1889827013,-8,11];

function f1() {

    return f1;

}

function f2(a3, a4, a5) {

    function f6() {

        const v8 = f1(v0, -65536n);

        const v10 = Uint8ClampedArray();

        for (const v12 in "2") {

            function f13(a14) {

                function F15(a17, a18, a19) {

                    if (!new.target) { throw 'must be called with new'; }

                }

                +F15;

                Array(v10).concat();

                return f13;

            }

            const v25 = { maxByteLength: 268435456 };

            const v26 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));

            v26.exports;

            f13(f13);

            f13();

            try {

            } catch(e30) {

                function f31() {

                    const v32 = {};

                    let v34;

                    try {

                    const t0 = "function";

                    v34 = t0();

                    } catch (e) {}

                    const v38 = Math.tan(1.2010262472965243e+308 - 1.2010262472965243e+308, v8, v34);

                    v38 + v38;

                }

                f31();

                let v42 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);

                Reflect.setPrototypeOf([8], Math);

                new BigInt64Array(256);

                v42.valueOf = gc;

                (9007199254740992n * 9007199254740992n).toString();

            } finally {

            }

        }

        return a3;

    }

    return ("p").search(f6);

}

const v58 = new Worker(f2, { type: "function" });

v58.getMessage();