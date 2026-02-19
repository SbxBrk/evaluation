
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 29647;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
const v6 = [v5,v3,v5,v4,v4];
FuzzerInjectionPoint(9);
[v5,v6,F0,v5];
FuzzerInjectionPoint(10);
[v6,v4,F0,v4];
FuzzerInjectionPoint(11);
new Int8Array(435409343);
FuzzerInjectionPoint(12);
const v15 = new BigUint64Array();
FuzzerInjectionPoint(13);
function f16() {
FuzzerInjectionPoint(14);
    const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(20);
    v15.__proto__;
FuzzerInjectionPoint(21);
    const v19 = [11,-46062,11,8402];
FuzzerInjectionPoint(22);
    for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(23);
        v19[v20];
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f16();
FuzzerInjectionPoint(27);
f16();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(29);
f16();
FuzzerInjectionPoint(30);
new Uint8ClampedArray(5);
FuzzerInjectionPoint(31);
new Uint32Array(5);
FuzzerInjectionPoint(32);
new Float64Array(128);
FuzzerInjectionPoint(33);
[-4.0,1000000000.0,Infinity,4.915505367237433,Infinity,-1000.0,1.1455504459668275e+308,-3.0];
FuzzerInjectionPoint(34);
[0.047296256080139876,-8.74226968079417,0.49045679313645807,481808.22061824054,-4.0,-3.0];
FuzzerInjectionPoint(35);
try { (-1390970407).lastIndexOf(1.3289797263460695e+308); } catch (e) {}
FuzzerInjectionPoint(36);
[-3.322904752130381e+307,-393944.27589832665,-4.0,0.009900803484355958,-979031.6471238576,0.6793906166567713,-5.300398555259993e+307,0.36873365495563803,0.3155878100854759,-4.0];
FuzzerInjectionPoint(37);
let v41 = 512;
FuzzerInjectionPoint(38);
Array(30321);
FuzzerInjectionPoint(39);
(57661).entries;
FuzzerInjectionPoint(40);
function f48() {
FuzzerInjectionPoint(41);
    return Array;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
function f50(a51) {
FuzzerInjectionPoint(44);
    const v54 = {

        ["4"](a53) {
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    return v54;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
268435440 >> 268435440;
FuzzerInjectionPoint(51);
new Float64Array();
FuzzerInjectionPoint(52);
class C59 {

    constructor(a61) {
FuzzerInjectionPoint(54);
        Object.defineProperty(this, "p26", { set: C59 });
FuzzerInjectionPoint(55);
    }

}
FuzzerInjectionPoint(57);
v41++;
FuzzerInjectionPoint(58);
class C63 {

    static #o(a65) {
FuzzerInjectionPoint(60);
    }

}
FuzzerInjectionPoint(62);
C63.length;
FuzzerInjectionPoint(63);
const v67 = (-2147483649).constructor;
FuzzerInjectionPoint(64);
const t67 = -2147483649;
FuzzerInjectionPoint(65);
t67.e = v67;
FuzzerInjectionPoint(66);
v67();