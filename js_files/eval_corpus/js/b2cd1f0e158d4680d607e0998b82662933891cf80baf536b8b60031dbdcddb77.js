
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0D,

            0x01, 0x60, 0x09, 0x7F, 0x7F, 0x7D, 0x7F, 0x7F, 0x7C, 0x7F,

            0x7F, 0x7D, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00,

            0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02,

            0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04, 0x01,

            0x02, 0x00, 0x0B,

        ])));
FuzzerInjectionPoint(11);
        const v17 = v16.exports;
FuzzerInjectionPoint(12);
        let v18;
FuzzerInjectionPoint(13);
        try { v18 = v17.w0(v17); } catch (e) {}
FuzzerInjectionPoint(14);
        return v18;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
    return f4(f0);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v20 = f0(f0, f0, f0);
FuzzerInjectionPoint(20);
f0(v20, f0, v20);