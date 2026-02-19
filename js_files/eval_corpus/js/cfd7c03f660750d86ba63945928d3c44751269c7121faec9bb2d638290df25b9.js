
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const v2 = new C1();

function f3(a4, a5, a6) {

    function f7(a8) {

        const v9 = a8 ?? a8;

        v9 + v9;

        const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

            0x01, 0x60, 0x07, 0x7C, 0x7D, 0x7F, 0x7C, 0x7F, 0x7D, 0x7F,

            0x01, 0x7E, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

            0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77,

            0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x0D, 0x01, 0x0B,

            0x01, 0x01, 0x7E, 0x42, 0x77, 0x21, 0x07, 0x20, 0x07, 0x0F,

            0x0B,

        ])));

        try { v20.constructor(a6); } catch (e) {}

        const v23 = v20.exports.w0;

        let v24;

        try { v24 = v23.type(); } catch (e) {}

        const v25 = v24?.__defineSetter__;

        try { new v25(v2, a6); } catch (e) {}

        v23();

        return a6;

    }

    %OptimizeFunctionOnNextCall(f7);

    f7(a6);

    return f3;

}

f3(-536870912n, C1, -536870912n);

f3();