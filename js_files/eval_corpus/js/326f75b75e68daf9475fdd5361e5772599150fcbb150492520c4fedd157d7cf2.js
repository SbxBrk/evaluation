
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Uint8Array = f2;
FuzzerInjectionPoint(6);
const v6 = {

    valueOf(a4) {
FuzzerInjectionPoint(8);
        const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(14);
        return v5;
FuzzerInjectionPoint(15);
    },

};
FuzzerInjectionPoint(17);
const v8 = (1293).toString();
FuzzerInjectionPoint(18);
try { v8.codePointAt(v6); } catch (e) {}