
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #valueOf(a5, a6) {
FuzzerInjectionPoint(3);
        typeof this;
FuzzerInjectionPoint(4);
        a6 === "symbol";
FuzzerInjectionPoint(5);
        return a5;
FuzzerInjectionPoint(6);
    }

    static #o(a11) {
FuzzerInjectionPoint(8);
        super.a ||= a11;
FuzzerInjectionPoint(9);
        const v12 = %WasmStruct();
FuzzerInjectionPoint(10);
        return a11;
FuzzerInjectionPoint(11);
    }

    [1176074842] = -9007199254740990;

}
FuzzerInjectionPoint(14);
const v13 = new C3();
FuzzerInjectionPoint(15);
new C3();
FuzzerInjectionPoint(16);
const v15 = new C3();
FuzzerInjectionPoint(17);
v15[1176074842];
FuzzerInjectionPoint(18);
new Uint8Array();
FuzzerInjectionPoint(19);
const v23 = new Uint8Array(408);
FuzzerInjectionPoint(20);
v23.reverse();
FuzzerInjectionPoint(21);
new Float32Array(1176074842);
FuzzerInjectionPoint(22);
function f27(a28, a29) {
FuzzerInjectionPoint(23);
    const v30 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(29);
    v30.exports;
FuzzerInjectionPoint(30);
    return a28;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f27(f27(), f27);
FuzzerInjectionPoint(33);
const v34 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(39);
let v36;
FuzzerInjectionPoint(40);
try { v36 = BigInt64Array.bind(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(41);
new BigInt64Array(129);
FuzzerInjectionPoint(42);
4 % 4;
FuzzerInjectionPoint(43);
v36.e = BigUint64Array;
FuzzerInjectionPoint(44);
new BigUint64Array(129);
FuzzerInjectionPoint(45);
v13.g = v13;
FuzzerInjectionPoint(46);
const v43 = [];
FuzzerInjectionPoint(47);
const v44 = { arguments: v43, type: "function" };
FuzzerInjectionPoint(48);
const v46 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x01, 0x60, 0x08, 0x7E, 0x7E, 0x7F, 0x7E, 0x7C, 0x7E, 0x7E,

    0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01,

    0x00, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));