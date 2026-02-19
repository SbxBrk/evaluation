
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

        const v10 = v9?.w0;

        try { new v10(); } catch (e) {}

        let v12;

        try { v12 = new Int8Array(a2, a2, a6); } catch (e) {}

        try { v12.indexOf(f5, v8, a6, v9); } catch (e) {}

        const v14 = v9.w0();

        v14 ?? v14;

        return f5;

    }

    %OptimizeFunctionOnNextCall(f5);

    f5(f1);

    return f5;

}

f1(Int8Array, f1, f1);

f1();