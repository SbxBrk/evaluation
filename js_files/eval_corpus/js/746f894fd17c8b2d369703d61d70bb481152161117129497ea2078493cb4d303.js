
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000.0,-1000000000.0];
FuzzerInjectionPoint(2);
class C1 {

    static {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(11);
            v0.__proto__ = v3;
FuzzerInjectionPoint(12);
            const v4 = v3.exports;
FuzzerInjectionPoint(13);
            v4.f = v4;
FuzzerInjectionPoint(14);
        } catch(e5) {
FuzzerInjectionPoint(15);
            e5.stack;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
const v7 = /C4\c/mdsiy;
FuzzerInjectionPoint(20);
function F8(a10, a11) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    try { a11.findLastIndex(a11, F8, v0, F8, v7); } catch (e) {}
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v13 = new F8(v7, v0);
FuzzerInjectionPoint(25);
const t28 = v13.constructor;
FuzzerInjectionPoint(26);
new t28(C1, v7);