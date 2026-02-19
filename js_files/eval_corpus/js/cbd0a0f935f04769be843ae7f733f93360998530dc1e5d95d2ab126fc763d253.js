
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(3);
        let v4 = this;
FuzzerInjectionPoint(4);
        v4 **= a5;
FuzzerInjectionPoint(5);
    }

    156;

    static set a(a7) {
FuzzerInjectionPoint(8);
        const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01,

            0x00, 0x05, 0x06, 0x06, 0x01, 0x7F, 0x00, 0x41, 0x70, 0x0B,

            0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09,

            0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(15);
        v10.exports;
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v12 = new C3(C3);
FuzzerInjectionPoint(19);
const v13 = new C3(-8.262812063201842e+307);
FuzzerInjectionPoint(20);
const v14 = new C3(v13);
FuzzerInjectionPoint(21);
const v16 = new Set();
FuzzerInjectionPoint(22);
const v20 = [-6.607320511870746e+306,690.9652711922431,-1000.0,1000000.0,0.12664223323362,0.21543686217853053,0.0,-1000.0];
FuzzerInjectionPoint(23);
const v22 = new BigUint64Array();
FuzzerInjectionPoint(24);
function f23() {
FuzzerInjectionPoint(25);
    function f24(a25) {
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    v16["add"](-2.9938085856909513, ..."add", v14, v12, v13, ..."add");
FuzzerInjectionPoint(28);
    const v28 = %WasmStruct();
FuzzerInjectionPoint(29);
    try {
FuzzerInjectionPoint(30);
        ("add").trimStart();
FuzzerInjectionPoint(31);
    } catch(e30) {
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v32 = !v22.length;
FuzzerInjectionPoint(34);
    new Proxy(v20, { preventExtensions: f24 });
FuzzerInjectionPoint(35);
    return v32;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f23();
FuzzerInjectionPoint(38);
f23();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(40);
f23();