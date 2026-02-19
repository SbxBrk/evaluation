
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (1e-15).constructor;
FuzzerInjectionPoint(2);
try { v1(v1); } catch (e) {}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    return f10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function* f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(12);
    return a14;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C16 {

    static n(a18, a19) {
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v20 = [-12,-54485,-646522833,-2147483649,2129450216,10278,-4294967297];
FuzzerInjectionPoint(19);
const v21 = [-1742816516,-40008];
FuzzerInjectionPoint(20);
const v22 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(21);
const v23 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(27);
class C24 {

    constructor(a26, a27, a28) {
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
const v29 = { d: v22, e: v21, ...v20 };
FuzzerInjectionPoint(32);
const v31 = Uint16Array[2];
FuzzerInjectionPoint(33);
const v32 = [-983.5358627331157,0.5495627215473591,-1000000.0,-0.5076567772789726,0.16127806890355467];
FuzzerInjectionPoint(34);
with (/\11/msgiy) {
FuzzerInjectionPoint(35);
    v32 != source;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
try { v31(); } catch (e) {}