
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

        const v9 = v8.exports;

        const v10 = v9.w0(v9);

        const v12 = Symbol.dispose;

        const v14 = {

            [v12]() {

            },

        };

        using v15 = v14;

        function f16() {

            const v17 = [4,-61572,9,1957989437,1073741824,128,-2];

            for (let v18 = 0; v18 < 5; v18++) {

                v17[1587200051];

                class C21 extends WeakMap {

                }

            }

            return a3;

        }

        f16();

        return v10;

    }

    %OptimizeFunctionOnNextCall(f5);

    f5();

    return a3;

}

f1(f1, f1, 1587200051);

f1();