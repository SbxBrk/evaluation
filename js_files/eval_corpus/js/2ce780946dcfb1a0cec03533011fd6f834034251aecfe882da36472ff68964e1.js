
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol();
FuzzerInjectionPoint(2);
const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(8);
const v4 = v3.constructor;

try { v4(v1); } catch (e) {}
FuzzerInjectionPoint(10);
for (const v8 in "toTimeString") {
FuzzerInjectionPoint(11);
    ("-5").anchor().toLocaleLowerCase();
FuzzerInjectionPoint(12);
    function F12(a14, a15, a16) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }

        ("-767161113").localeCompare();
FuzzerInjectionPoint(15);
        class C19 {

            static set f(a21) {
FuzzerInjectionPoint(17);
            }

        }
FuzzerInjectionPoint(19);
    }

    new F12();
FuzzerInjectionPoint(21);
}