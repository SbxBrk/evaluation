
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    a4.name;

    function f6(a7) {

        function f8() {

            const v9 = [4,-61572,9,1957989437,1073741824,128,-2];

            for (let v10 = 0; v10 < 5; v10++) {

                v9[1587200051];

                class C13 extends WeakMap {

                }

            }

            return f1;

        }

        const v14 = f8();

        try { v14.apply(); } catch (e) {}

        return v14;

    }

    %OptimizeFunctionOnNextCall(f6);

    const v16 = f6(1587200051);

    const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

        0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

        0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

        0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

        0x01, 0x02, 0x00, 0x0B,

    ])));

    v18.exports.w0();

    return v16;

}

const v21 = f1(f1, 1587200051, f1);

f1(v21, f1, v21);