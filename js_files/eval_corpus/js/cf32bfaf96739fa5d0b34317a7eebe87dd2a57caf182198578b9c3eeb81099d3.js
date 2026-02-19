
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C7 extends WeakMap {

}
FuzzerInjectionPoint(3);
with (C7) {
FuzzerInjectionPoint(4);
    function f10() {
FuzzerInjectionPoint(5);
        const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(11);
        return 58386;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f10();
FuzzerInjectionPoint(14);
    f10();
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(16);
    f10();
FuzzerInjectionPoint(17);
}