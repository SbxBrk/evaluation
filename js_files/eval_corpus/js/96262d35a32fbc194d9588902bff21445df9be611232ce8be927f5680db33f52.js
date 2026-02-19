
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    for (let i3 = 0, i4 = 10; i4; i4--) {

    }

    const v15 = {

        set c(a11) {

            const v12 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));

            ("").normalize();

        },

    };

    return v15;

}

const v16 = f0();

class C17 {

    [f0] = v16;

}

const v18 = new C17();

function f19(a20, a21) {

    return f19;

}

const v24 = [v18];

new Worker(f19, { arguments: v24, type: "function" });