
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5(a6) {

        const v7 = a6?.constructor;

        try { v7(); } catch (e) {}

        const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        const v11 = v10.exports;

        const v12 = v11?.w0;

        try { v12(); } catch (e) {}

        const v14 = new Int8Array();

        try { v14.reduceRight(); } catch (e) {}

        const v16 = v11.w0();

        v16 ?? v16;

        return Int8Array;

    }

    %OptimizeFunctionOnNextCall(f5);

    return f5();

}

const v19 = f1(f1, f1, f1);

f1(v19, v19, f1);