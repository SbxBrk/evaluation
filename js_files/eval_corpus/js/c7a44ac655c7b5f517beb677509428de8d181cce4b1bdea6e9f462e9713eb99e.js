
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i7 = 0, i8 = 10; i8;) {

        i8 /= -34827;

        const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        function f14(a15) {

            try { a15(v13, a15, arguments, ...arguments); } catch (e) {}

            return arguments;

        }

        f14();

    }

    return f0;

}

const v21 = { type: "function" };

const v22 = new Worker(f0, v21);

v22.getMessage("function", v21, v22);