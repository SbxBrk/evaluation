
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

        let v15;

        try { v15 = v14.apply(); } catch (e) {}

        v15 ?? v15;

        return v14;

    }

    %OptimizeFunctionOnNextCall(f6);

    const v17 = f6(f6);

    const v19 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

        0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

        0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

        0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

        0x01, 0x02, 0x00, 0x0B,

    ])));

    const v20 = v19.exports;

    v20.w0();

    v20.w0();

    for (let v23 = 0; v23 < 5; v23++) {

    }

    return v17;

}

const v24 = f1(f1, 1587200051, f1);

f1(v24, f1, v24);