
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6) {
FuzzerInjectionPoint(2);
    const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(8);
    v7.exports;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
f5(f5);
FuzzerInjectionPoint(12);
Uint8Array.bind();
FuzzerInjectionPoint(13);
new Int16Array();
FuzzerInjectionPoint(14);
new Float32Array(39928069);
FuzzerInjectionPoint(15);
function F17(a19) {
FuzzerInjectionPoint(16);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
    class C21 {

        #c = -5.778519726857723;

        static {
FuzzerInjectionPoint(20);
            try {
FuzzerInjectionPoint(21);
                this.#c;
FuzzerInjectionPoint(22);
            } catch(e24) {
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
        }

    }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
new F17();