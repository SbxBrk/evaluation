
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0();
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C7 extends f6 {

}
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    let v11 = -65537;
FuzzerInjectionPoint(10);
    while (v11) {
FuzzerInjectionPoint(11);
        function f12() {
FuzzerInjectionPoint(12);
            return f12;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f12();
FuzzerInjectionPoint(15);
        v11++;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
new C7();
FuzzerInjectionPoint(20);
new Date();

class C21 {

    static {
FuzzerInjectionPoint(23);
        try {
FuzzerInjectionPoint(24);
            const v23 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(30);
            const v24 = v23.exports;
FuzzerInjectionPoint(31);
            v24.f = v24;
FuzzerInjectionPoint(32);
        } catch(e25) {
FuzzerInjectionPoint(33);
            e25.stack;
FuzzerInjectionPoint(34);
            const v27 = e25.stack;

            try { v27.padEnd("1073741824"); } catch (e) {}
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
    }

}