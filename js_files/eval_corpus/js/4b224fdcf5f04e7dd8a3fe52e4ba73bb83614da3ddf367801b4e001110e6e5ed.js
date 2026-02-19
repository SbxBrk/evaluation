
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f2(a3, a4) {

    return a3;

}

function f5(a6, a7) {

    for (const v9 in "toTimeString") {

        class C10 {

            static {

                let v11 = this;

                try {

                    const v12 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                        0x01, 0x00,

                    ])));

                    f2(v12, v9);

                    Object.defineProperty(F0, "d", { writable: true, configurable: true, set: f5 });

                    ({"a":v11,"b":F0,"g":v11,} = v11);

                } catch(e14) {

                }

            }

        }

    }

    return f5;

}

const v18 = new Worker(f5, { type: "function" });

v18.getMessage();