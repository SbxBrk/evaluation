
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5(a6) {

        const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        v8.exports.w0();

        function f11() {

            const v12 = [4,-61572,9,1957989437,1073741824,128,-2];

            const v17 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });

            const v19 = new Float32Array(v17);

            v19[20];

            for (let v21 = 0; v21 < 5; v21++) {

                v12[1587200051];

                class C24 extends WeakMap {

                }

            }

            return f1;

        }

        f11();

        return f11();

    }

    %OptimizeFunctionOnNextCall(f5);

    return f5();

}

const v28 = f1(f1, 1587200051, f1);

f1(v28, f1, v28);