
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
["getUTCDay","getUTCDay","getUTCDay"];
FuzzerInjectionPoint(2);
function F4() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.e = -11852;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F4();
FuzzerInjectionPoint(7);
const v9 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(8);
const v10 = v7.__proto__;
FuzzerInjectionPoint(9);
for (let i12 = 0; i12 < 9; i12++) {
FuzzerInjectionPoint(10);
    v9.multiline;
FuzzerInjectionPoint(11);
    try { v10(i12); } catch (e) {}
FuzzerInjectionPoint(12);
    const t11 = "toString";
FuzzerInjectionPoint(13);
    t11.length = i12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
["o"];
FuzzerInjectionPoint(16);
["boolean","o"];
FuzzerInjectionPoint(17);
[65536,9007199254740992,56864,-13,-2037670161];
FuzzerInjectionPoint(18);
[-19958,-1438561102,-9223372036854775807,8];
FuzzerInjectionPoint(19);
const v24 = [-9223372036854775807,64,65535,-128,256,4294967297,-1,4294967296,257,-602666319];
FuzzerInjectionPoint(20);
class C25 {

}
FuzzerInjectionPoint(22);
const t21 = "1073741823";
FuzzerInjectionPoint(23);
delete t21.length;
FuzzerInjectionPoint(24);
Symbol.toPrimitive;
FuzzerInjectionPoint(25);
function f32(a33) {
FuzzerInjectionPoint(26);
    const v40 = {

        h: v24,

        p(a35, a36) {
FuzzerInjectionPoint(29);
            let v37 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(30);
        },

        f: a33,

        [-4294967295](a39) {
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    return v40;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v41 = f32(127);
FuzzerInjectionPoint(38);
function f42(a43, a44, a45) {
FuzzerInjectionPoint(39);
    return a45;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
v41[65536];
FuzzerInjectionPoint(42);
f32(-4294967295);
FuzzerInjectionPoint(43);
const v48 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));