
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.a = -16912;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
class C5 {

    static o(a7, a8) {
FuzzerInjectionPoint(8);
        return F0;
FuzzerInjectionPoint(9);
    }

    constructor(a13, a14, a15, a16) {
FuzzerInjectionPoint(11);
        F0.valueOf = a15;
FuzzerInjectionPoint(12);
        gc();
FuzzerInjectionPoint(13);
        gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C5();
FuzzerInjectionPoint(17);
new C5();
FuzzerInjectionPoint(18);
new C5();
FuzzerInjectionPoint(19);
class C30 {

    h;

    valueOf(a32, a33, a34, a35) {
FuzzerInjectionPoint(22);
        a35 ? a35 : a33;
FuzzerInjectionPoint(23);
        const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x07,

            0x01, 0x60, 0x03, 0x7F, 0x7E, 0x7E, 0x00, 0x03, 0x01, 0x00,

            0x04, 0x01, 0x00, 0x05, 0x06, 0x01, 0x01, 0x05, 0xEB, 0x8E,

            0x02, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x0A, 0x01, 0x7E,

            0x00, 0x42, 0xE8, 0xFF, 0xFF, 0xFF, 0x01, 0x0B, 0x07, 0x07,

            0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00,

            0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(32);
        v40.exports;
FuzzerInjectionPoint(33);
        return F0;
FuzzerInjectionPoint(34);
    }

    static g = WeakMap;

}
FuzzerInjectionPoint(37);
new C30();
FuzzerInjectionPoint(38);
new C30();
FuzzerInjectionPoint(39);
new C30();
FuzzerInjectionPoint(40);
const v46 = new BigUint64Array();
FuzzerInjectionPoint(41);
class C47 {

}
FuzzerInjectionPoint(43);
v46.__proto__ = C47;
FuzzerInjectionPoint(44);
function f49(a50) {
FuzzerInjectionPoint(45);
    const v53 = {

        [-4294967295](a52) {
FuzzerInjectionPoint(47);
        },

    };
FuzzerInjectionPoint(49);
    v53.f = v53;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f49();
FuzzerInjectionPoint(52);
f49();
FuzzerInjectionPoint(53);
%OptimizeFunctionOnNextCall(f49);
FuzzerInjectionPoint(54);
f49();