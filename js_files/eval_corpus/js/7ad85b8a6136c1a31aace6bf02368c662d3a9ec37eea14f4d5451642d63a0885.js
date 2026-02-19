
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483648];

function f2(a3, a4, a5) {

    function f6(a7) {

        const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x08,

            0x01, 0x06, 0x00, 0x06, 0x00, 0x19, 0x0B, 0x0B,

        ])));

        const v12 = v11.exports;

        const v13 = v12.w0;

        const v14 = v13(v13);

        v0[1472];

        v14 ?? v14;

        const v17 = v12.w0();

        const v18 = v17 ?? v17;

        return v18 ?? v18;

    }

    %OptimizeFunctionOnNextCall(f6);

    f6();

    return a3;

}

f2();

f2();