
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483648];

function f2(a3, a4, a5) {

    const v6 = a3 ?? a3;

    function f7(a8) {

        const v9 = [15,129,22753,-64420,-32015,-1];

        const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x08,

            0x01, 0x06, 0x00, 0x06, 0x00, 0x19, 0x0B, 0x0B,

        ])));

        const v14 = v13.exports;

        const v15 = v14.w0;

        let v16;

        try { v16 = v15(v9, v6); } catch (e) {}

        for (let v17 = 0; v17 < 5; v17++) {

        }

        v15(a8, v13, a5, f2);

        v0[1472];

        v14.w0(v9, v13, v16);

        return v14;

    }

    %OptimizeFunctionOnNextCall(f7);

    f7();

    return a3;

}

f2();

f2();