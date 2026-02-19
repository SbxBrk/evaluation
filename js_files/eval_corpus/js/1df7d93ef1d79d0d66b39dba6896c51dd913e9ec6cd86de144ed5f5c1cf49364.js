
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    const v12 = {

        [a5]: v0,

        h: a5,

        ["undefined"](a7, a8) {
FuzzerInjectionPoint(7);
            v0["undefined" / a8] = a8;
FuzzerInjectionPoint(8);
            const v10 = %WasmStruct();
FuzzerInjectionPoint(9);
            Object.defineProperty(v10, a5, { writable: true, configurable: true, get: f4 });
FuzzerInjectionPoint(10);
            super[f4] = "2147483648";
FuzzerInjectionPoint(11);
            super.c = "undefined";
FuzzerInjectionPoint(12);
            const v11 = %WasmStruct();
FuzzerInjectionPoint(13);
            return a7;
FuzzerInjectionPoint(14);
        },

        268435456: v0,

        matchAll: a5,

        e: v0,

    };
FuzzerInjectionPoint(19);
    return v12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v14 = f4(f4("string"));
FuzzerInjectionPoint(22);
const v15 = f4("2147483648");
FuzzerInjectionPoint(23);
function f16() {
FuzzerInjectionPoint(24);
    const v17 = f16.toLocaleString(f16, f16, f16, f16, f16);
FuzzerInjectionPoint(25);
    const v18 = /Q0k/ug;
FuzzerInjectionPoint(26);
    function f19() {
FuzzerInjectionPoint(27);
        return f16;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    v17.replace(v18, f19);
FuzzerInjectionPoint(30);
    return f16;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f16();
FuzzerInjectionPoint(33);
function F22(a24, a25) {
FuzzerInjectionPoint(34);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
    v0.a = a24;
FuzzerInjectionPoint(36);
    this.d = a24;
FuzzerInjectionPoint(37);
    this.e = a25;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v26 = new F22(v15, f4, v14);
FuzzerInjectionPoint(40);
new F22(v14, "string", "undefined", v26);
FuzzerInjectionPoint(41);
new F22(v15, "string");
FuzzerInjectionPoint(42);
function f30() {
FuzzerInjectionPoint(43);
    const v31 = new f4();
FuzzerInjectionPoint(44);
    function f32(a33, a34) {
FuzzerInjectionPoint(45);
        v31[0] = -2;
FuzzerInjectionPoint(46);
        return f32;
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    f32();
FuzzerInjectionPoint(49);
    f32(f30, f30);
FuzzerInjectionPoint(50);
    return f30;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v38 = f30();
FuzzerInjectionPoint(53);
f30();
FuzzerInjectionPoint(54);
const v40 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(55);
function f41(a42, a43) {
FuzzerInjectionPoint(56);
    %OptimizeFunctionOnNextCall(v38);
FuzzerInjectionPoint(57);
    const v46 = new ArrayBuffer(0, ArrayBuffer);
FuzzerInjectionPoint(58);
    const v47 = v46.slice;
FuzzerInjectionPoint(59);
    try { v47.call(0); } catch (e) {}
FuzzerInjectionPoint(60);
    v38();
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
v40.toString = f41;
FuzzerInjectionPoint(63);
class C50 extends Set {

    [v40] = v40;

}