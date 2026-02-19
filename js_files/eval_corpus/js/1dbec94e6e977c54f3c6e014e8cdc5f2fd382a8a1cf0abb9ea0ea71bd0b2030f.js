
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

            let [v13,v14,...v15] = v12;

            for (let v16 = 0; v16 < 5; v16++) {

                v12[1587200051];

                class C19 extends WeakMap {

                }

            }

        }

        f11();

        f11();

        return a6;

    }

    %OptimizeFunctionOnNextCall(f5);

    f5();

    return a4;

}

f1(f1, 1587200051, f1);

f1();