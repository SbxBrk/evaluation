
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

        const v9 = v7.exports.w0;

        for (let i11 = 0, i12 = a3;

            (() => {

                const v13 = i11 < i12;

                v13 && i11;

                return v13;

            })();

            ) {

        }

        v9();

        return a5;

    }

    %OptimizeFunctionOnNextCall(f4);

    f4(f0);

    return f0;

}

const v21 = f0(f0, f0, f0);

v21(v21, f0, f0);