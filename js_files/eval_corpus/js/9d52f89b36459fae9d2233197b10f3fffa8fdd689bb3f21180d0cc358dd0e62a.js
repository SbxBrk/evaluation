
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F2();
FuzzerInjectionPoint(7);
const v8 = [24903];
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    return { 9: v8 };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C11 {

}
FuzzerInjectionPoint(13);
const v29 = {

    valueOf(a14) {
FuzzerInjectionPoint(15);
        const v28 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

            0x01, 0x60, 0x09, 0x7F, 0x7C, 0x7D, 0x7C, 0x7C, 0x7F, 0x7C,

            0x7C, 0x7D, 0x01, 0x7D, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

            0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

            0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x1F,

            0x01, 0x1D, 0x03, 0x01, 0x7D, 0x01, 0x7F, 0x01, 0x7F, 0x20,

            0x02, 0x20, 0x02, 0x96, 0x21, 0x09, 0x20, 0x00, 0x20, 0x05,

            0x49, 0x21, 0x0A, 0x20, 0x07, 0x20, 0x06, 0x66, 0x21, 0x0B,

            0x0B,

        ])));
FuzzerInjectionPoint(26);
    },

};
FuzzerInjectionPoint(28);
function F30(a32) {
FuzzerInjectionPoint(29);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v36 = new Int8Array(1293);
FuzzerInjectionPoint(32);
const v38 = Uint32Array.toString();
FuzzerInjectionPoint(33);
try { v38.codePointAt(v29); } catch (e) {}
FuzzerInjectionPoint(34);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(35);
    const v42 = {};
FuzzerInjectionPoint(36);
    const v43 = {};
FuzzerInjectionPoint(37);
    const v44 = {};
FuzzerInjectionPoint(38);
    const v45 = {};
FuzzerInjectionPoint(39);
    Array(122);
FuzzerInjectionPoint(40);
    v36.join("undefined");
FuzzerInjectionPoint(41);
}