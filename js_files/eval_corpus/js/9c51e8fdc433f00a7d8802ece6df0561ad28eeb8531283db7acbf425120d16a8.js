
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = a4;
FuzzerInjectionPoint(4);
    this.d = a5;
FuzzerInjectionPoint(5);
    this.c = a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F6(a8, a9, a10) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = [-128];
FuzzerInjectionPoint(11);
function F14(a16, a17, a18, a19) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    this.d = a19;
FuzzerInjectionPoint(14);
    this.h = v11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new Int8Array();
FuzzerInjectionPoint(17);
[-229,1073741824,9007199254740992,57834,-536870912,-729622857,16,-30692,-5,536870888];
FuzzerInjectionPoint(18);
[1935898983];
FuzzerInjectionPoint(19);
class C30 {

}
FuzzerInjectionPoint(21);
const v31 = new C30();
FuzzerInjectionPoint(22);
const v38 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x06,

    0x01, 0x60, 0x02, 0x7C, 0x7F, 0x00, 0x03, 0x02, 0x01, 0x00,

    0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00,

    0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(29);
function f39(a40, a41, a42) {
FuzzerInjectionPoint(30);
    return { [536870888]: 1.5554632819502635e+308 };
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
function f45(a46, a47, a48) {
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v52 = new Int16Array(268435456, 0, 2);
FuzzerInjectionPoint(35);
const v53 = v52.constructor;
FuzzerInjectionPoint(36);
class C54 {

}
FuzzerInjectionPoint(38);
const v58 = [-65537,268435441];
FuzzerInjectionPoint(39);
const v62 = new BigInt64Array();
FuzzerInjectionPoint(40);
const v63 = v62.constructor;
FuzzerInjectionPoint(41);
let v64;
FuzzerInjectionPoint(42);
try { v64 = new v63(v58); } catch (e) {}
FuzzerInjectionPoint(43);
function f65() {
FuzzerInjectionPoint(44);
    const v67 = {

        a: v64,

        [v53]: 3.0,

        h: 0.9446028495854856,

        ...v31,

        __proto__: v53,

        valueOf() {
FuzzerInjectionPoint(51);
        },

    };
FuzzerInjectionPoint(53);
    v67.valueOf(v67, v67, 64, v67, v67);
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
try { f65.__defineSetter__(); } catch (e) {}
FuzzerInjectionPoint(56);
f65();