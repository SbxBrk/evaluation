
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    class C4 {

    }

    const v8 = new SharedArrayBuffer(C4, { maxByteLength: 70 });

    const v10 = new Uint8Array(v8);

    function f11(a12) {

        for (let v13 = 0; v13 < 5; v13++) {

            function f14() {

                return v13;

            }

            v10[98] = v10;

            f14 + a12;

        }

        const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        v17.exports.w0(Uint8Array, f0);

        return v10;

    }

    %OptimizeFunctionOnNextCall(f11);

    f11();

    return v10;

}

f0(f0, f0(f0, f0, f0), f0);