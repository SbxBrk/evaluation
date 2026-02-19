
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

    static 221 = "f";

    6;

    static ["bigint"] = "f";

    static g = 128;

    [-1];

}
FuzzerInjectionPoint(8);
const v6 = new C5();
FuzzerInjectionPoint(9);
const v7 = new C5();
FuzzerInjectionPoint(10);
const v8 = new C5();
FuzzerInjectionPoint(11);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    this.d = a12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F9(v7, "-6", C5);
FuzzerInjectionPoint(16);
const v15 = new F9("f", "-6", v6);
FuzzerInjectionPoint(17);
new F9("f", "bigint", v8);
FuzzerInjectionPoint(18);
function f17() {
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
function f18() {
FuzzerInjectionPoint(21);
    return f17;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v19 = [f17];
FuzzerInjectionPoint(24);
const v20 = [v19];
FuzzerInjectionPoint(25);
[v19,v19,f17];
FuzzerInjectionPoint(26);
if ("f") {
FuzzerInjectionPoint(27);
    var a = f17;
FuzzerInjectionPoint(28);
} else {
FuzzerInjectionPoint(29);
    const v25 = !5;
FuzzerInjectionPoint(30);
    f18 + 5;
FuzzerInjectionPoint(31);
    +5;
FuzzerInjectionPoint(32);
    Math.cos(v25);
FuzzerInjectionPoint(33);
    Math.exp(-8);
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
class C30 extends f18 {

    static 268435441 = v20;

    2588481671;

    static #a;

    5 = v15;

    static #e = v8;

}
FuzzerInjectionPoint(42);
const v31 = new C30();
FuzzerInjectionPoint(43);
const v37 = new Int8Array(f17);
FuzzerInjectionPoint(44);
const v40 = new Uint32Array(3127);
FuzzerInjectionPoint(45);
const v43 = new BigInt64Array(f18);
FuzzerInjectionPoint(46);
function f44() {
FuzzerInjectionPoint(47);
    return v40;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
function f45(a46, a47, a48, a49) {
FuzzerInjectionPoint(50);
    const v60 = {

        get g() {
FuzzerInjectionPoint(52);
            const v54 = 3 || 6;
FuzzerInjectionPoint(53);
            !v54;
FuzzerInjectionPoint(54);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(55);
            6 >>> 3;
FuzzerInjectionPoint(56);
            Math.log(6);
FuzzerInjectionPoint(57);
            return v54 || v54;
FuzzerInjectionPoint(58);
        },

    };
FuzzerInjectionPoint(60);
    return a49;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
-4 | 256;
FuzzerInjectionPoint(63);
Math.log1p(v43);
FuzzerInjectionPoint(64);
~v31;
FuzzerInjectionPoint(65);
~v37;
FuzzerInjectionPoint(66);
Math.cbrt(-9.33170269049412e+307);
FuzzerInjectionPoint(67);
Math.cbrt(v31);
FuzzerInjectionPoint(68);
let v71 = f45(256, 256, v43, v40);
FuzzerInjectionPoint(69);
const v72 = f44();
FuzzerInjectionPoint(70);
f44();
FuzzerInjectionPoint(71);
f44();
FuzzerInjectionPoint(72);
%OptimizeMaglevOnNextCall(f44);
FuzzerInjectionPoint(73);
let v75 = f44();
FuzzerInjectionPoint(74);
[v71,v75,...BigInt64Array] = v72;