
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
try { v4(); } catch (e) {}
FuzzerInjectionPoint(8);
function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    function f17() {
FuzzerInjectionPoint(11);
        for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(12);
            const v19 = v18 ** v18;
FuzzerInjectionPoint(13);
            const v20 = v19 != v19;
FuzzerInjectionPoint(14);
            v20 || v20;
FuzzerInjectionPoint(15);
            class C32 {

                static #valueOf(a34) {
FuzzerInjectionPoint(17);
                    eval();
FuzzerInjectionPoint(18);
                }

            }
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f17();
FuzzerInjectionPoint(23);
    f17();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F10();