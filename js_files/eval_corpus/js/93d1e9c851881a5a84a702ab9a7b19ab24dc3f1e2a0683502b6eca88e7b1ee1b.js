
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
new BigInt64Array(0);
FuzzerInjectionPoint(3);
new Uint16Array(64);
FuzzerInjectionPoint(4);
const v9 = new Float64Array(2979);
FuzzerInjectionPoint(5);
/xyz{1,32}(?<!a)/vsy;
FuzzerInjectionPoint(6);
/a\nb\bc+/musgy;
FuzzerInjectionPoint(7);
/[x]?/msiy;
FuzzerInjectionPoint(8);
[257,4,-34281,1230568557,10000];
FuzzerInjectionPoint(9);
[-16,536870912,-6925,28824,11,-2,-536870912,268435439];
FuzzerInjectionPoint(10);
[255,7,3,-4294967297,-9223372036854775808,-256,-1166113094,-9223372036854775808,257,-268435456];
FuzzerInjectionPoint(11);
function F16() {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    function f18(a19) {
FuzzerInjectionPoint(14);
        gc();
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Object.defineProperty(this, "c", { configurable: true, enumerable: true, set: f18 });
FuzzerInjectionPoint(17);
    this.c = 2147483649;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F16();
FuzzerInjectionPoint(20);
function f24(a25) {
FuzzerInjectionPoint(21);
    return { d: a25, [a25]: F16 };
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f24();
FuzzerInjectionPoint(24);
f24();
FuzzerInjectionPoint(25);
class C29 {

}
FuzzerInjectionPoint(27);
C29.prototype;
FuzzerInjectionPoint(28);
function f31() {
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const t29 = 3127;
FuzzerInjectionPoint(31);
t29[121] = 3127;
FuzzerInjectionPoint(32);
const v37 = new BigInt64Array();
FuzzerInjectionPoint(33);
v37.values();
FuzzerInjectionPoint(34);
function f39(a40, a41, a42, a43) {
FuzzerInjectionPoint(35);
    a43[520] = a41;
FuzzerInjectionPoint(36);
    a41 != a41;
FuzzerInjectionPoint(37);
    a43[520];
FuzzerInjectionPoint(38);
    return a43;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f39[520] = v9;
FuzzerInjectionPoint(41);
f39(2455, 3127, BigInt64Array, f39);
FuzzerInjectionPoint(42);
f24();
FuzzerInjectionPoint(43);
[-465.7193503036874,3.7412546420701034,1000000000.0];
FuzzerInjectionPoint(44);
function f49() {
FuzzerInjectionPoint(45);
    const v56 = {

        set f(a53) {
FuzzerInjectionPoint(47);
            const t0 = super.d;
FuzzerInjectionPoint(48);
            delete t0?.h;
FuzzerInjectionPoint(49);
        },

    };
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v63 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(58);
const v67 = {

    m(a65, a66) {
FuzzerInjectionPoint(60);
    },

};
FuzzerInjectionPoint(62);
let v69 = 9007199254740992;
FuzzerInjectionPoint(63);
Math.abs();
FuzzerInjectionPoint(64);
++v69;
FuzzerInjectionPoint(65);
try { (8).findIndex(); } catch (e) {}
FuzzerInjectionPoint(66);
const v87 = {

    set e(a81) {
FuzzerInjectionPoint(68);
    },

};
FuzzerInjectionPoint(70);
class C89 {

}
FuzzerInjectionPoint(72);
const t75 = "-9223372036854775807";
FuzzerInjectionPoint(73);
t75[459] = 9;
FuzzerInjectionPoint(74);
const v99 = {

    valueOf(a94, a95) {
FuzzerInjectionPoint(76);
        /\ud808\udf45*/musiy;
FuzzerInjectionPoint(77);
        /foo(?!bar)baz/vsgy;
FuzzerInjectionPoint(78);
        const t0 = /[^123]+/muds;
FuzzerInjectionPoint(79);
        t0[5] ^= Math;
FuzzerInjectionPoint(80);
        return Math;
FuzzerInjectionPoint(81);
    },

    type: "minor",

};
FuzzerInjectionPoint(84);
gc(v99);