
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = 2147483649;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    return { d: a5, [a5]: F0 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
class C9 {

}
FuzzerInjectionPoint(13);
C9.prototype;
FuzzerInjectionPoint(14);
function f11() {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const t15 = 3127;
FuzzerInjectionPoint(17);
t15[121] = 3127;
FuzzerInjectionPoint(18);
const v17 = new BigInt64Array();
FuzzerInjectionPoint(19);
v17.values();
FuzzerInjectionPoint(20);
function f19(a20, a21, a22, a23) {
FuzzerInjectionPoint(21);
    a21 != a21;
FuzzerInjectionPoint(22);
    a23[520];
FuzzerInjectionPoint(23);
    return a23;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f19(2455, 3127, BigInt64Array, f19);
FuzzerInjectionPoint(26);
f4();
FuzzerInjectionPoint(27);
[-465.7193503036874,3.7412546420701034,1000000000.0];
FuzzerInjectionPoint(28);
function f29() {
FuzzerInjectionPoint(29);
    const v36 = {

        set f(a33) {
FuzzerInjectionPoint(31);
            const t0 = super.d;
FuzzerInjectionPoint(32);
            delete t0?.h;
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v43 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(42);
const v47 = {

    m(a45, a46) {
FuzzerInjectionPoint(44);
    },

};
FuzzerInjectionPoint(46);
let v49 = 9007199254740992;
FuzzerInjectionPoint(47);
Math.abs();
FuzzerInjectionPoint(48);
++v49;
FuzzerInjectionPoint(49);
try { (8).findIndex(); } catch (e) {}
FuzzerInjectionPoint(50);
const v67 = {

    set e(a61) {
FuzzerInjectionPoint(52);
    },

};
FuzzerInjectionPoint(54);
class C69 {

}
FuzzerInjectionPoint(56);
const t59 = "-9223372036854775807";
FuzzerInjectionPoint(57);
t59[459] = 9;
FuzzerInjectionPoint(58);
const v79 = {

    valueOf(a74, a75) {
FuzzerInjectionPoint(60);
        /\ud808\udf45*/musiy;
FuzzerInjectionPoint(61);
        /foo(?!bar)baz/vsgy;
FuzzerInjectionPoint(62);
        const t0 = /[^123]+/muds;
FuzzerInjectionPoint(63);
        t0[5] ^= Math;
FuzzerInjectionPoint(64);
        return Math;
FuzzerInjectionPoint(65);
    },

    type: "minor",

};
FuzzerInjectionPoint(68);
gc(v79);