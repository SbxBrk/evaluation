
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    a4.name;

    function f6(a7) {

        const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

            0x01, 0x60, 0x05, 0x7D, 0x7F, 0x7F, 0x7C, 0x7F, 0x00, 0x03,

            0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06,

            0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00,

            0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

        ])));

        v14.exports.w0(f6);

        let v20 = ~Math.log2();

        for (let i = 0; i < 5; i++) {

            function f21(a22, a23, a24) {

            }

            v20 += 4294967296;

        }

        try { f1.apply(f6); } catch (e) {}

        return f1;

    }

    %OptimizeFunctionOnNextCall(f6);

    return f6(a2);

}

const v27 = f1(f1, 1587200051, f1);

f1(v27, f1, v27);