
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x07,

            0x01, 0x60, 0x02, 0x7F, 0x7D, 0x01, 0x7F, 0x03, 0x02, 0x01,

            0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00,

            0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01,

            0x00, 0x0A, 0x07, 0x01, 0x05, 0x00, 0x20, 0x00, 0x0F, 0x0B,

        ])));

        const v10 = v9?.toLocaleString;

        try { new v10(); } catch (e) {}

        const v12 = v9.exports;

        const v13 = v12?.w0;

        try { new v13(v12, a5); } catch (e) {}

        let v15 = v12.w0();

        v15--;

        return v15;

    }

    %OptimizeFunctionOnNextCall(f4);

    return f4(f4);

}

f0(f0, f0, f0);

f0();