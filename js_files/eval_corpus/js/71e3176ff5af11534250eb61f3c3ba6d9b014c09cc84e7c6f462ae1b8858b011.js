
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    function f2() {
FuzzerInjectionPoint(5);
        const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(11);
        v3.exports;
FuzzerInjectionPoint(12);
        [C1];
FuzzerInjectionPoint(13);
        return C1;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f2();
FuzzerInjectionPoint(16);
    f2();
FuzzerInjectionPoint(17);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
    return f2();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
new Int8Array(1347059901);
FuzzerInjectionPoint(22);
f0();