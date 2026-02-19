
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

let v1;

try { v1 = f0(); } catch (e) {}

function f2(a3, a4, a5) {

    function f6(a7) {

        const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

            0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

            0x01, 0x02, 0x00, 0x0B,

        ])));

        const v10 = v9.exports;

        const t21 = v10.w0;

        t21(a3, a4);

        v10.w0(v1);

        return a7;

    }

    %OptimizeFunctionOnNextCall(f6);

    return f6(f0);

}

f2(f2, f2, f0);

f2();