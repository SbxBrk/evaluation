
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

        new Float64Array(a5);

        try { Date.setUTCFullYear(a3); } catch (e) {}

        const v12 = v7.exports;

        const v13 = v12?.w0;

        let v14;

        try { v14 = v13(); } catch (e) {}

        let v15;

        try { v15 = v12.w0(v12, v14); } catch (e) {}

        return v15 ?? v15;

    }

    %OptimizeFunctionOnNextCall(f4);

    f4();

    return a3;

}

f0(f0, f0, f0);

f0();