
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Math.cos(-8.667501055480269);
FuzzerInjectionPoint(2);
class C6 {

    g;

    h = "1073741823";

    123;

    c = -4.221877022850638;

}
FuzzerInjectionPoint(8);
const v7 = new C6();
FuzzerInjectionPoint(9);
const v8 = {

    [C6]: v3,

    [v3]: "1073741823",

    ...v7,

    ...v3,

    2147483649: v3,

    a: WeakMap,

    f: v3,

    b: v3,

};
FuzzerInjectionPoint(19);
new Int8Array(256);
FuzzerInjectionPoint(20);
const v14 = new Uint32Array(3127);
FuzzerInjectionPoint(21);
const v17 = new BigInt64Array(2455);
FuzzerInjectionPoint(22);
function f18() {
FuzzerInjectionPoint(23);
    return v14;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
function f19(a20, a21, a22, a23) {
FuzzerInjectionPoint(26);
    const v34 = {

        get g() {
FuzzerInjectionPoint(28);
            const v28 = 3 || 3;
FuzzerInjectionPoint(29);
            !this;
FuzzerInjectionPoint(30);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(31);
            6 >>> 3;
FuzzerInjectionPoint(32);
            Math.log(6);
FuzzerInjectionPoint(33);
            return v28 || v28;
FuzzerInjectionPoint(34);
        },

    };
FuzzerInjectionPoint(36);
    return v34;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
let v35 = f19(256, 256, v17, v14);
FuzzerInjectionPoint(39);
f19(2455, 3127, BigInt64Array, v35);
FuzzerInjectionPoint(40);
f19(3127, 256, f19, 2455);
FuzzerInjectionPoint(41);
const v38 = f18();
FuzzerInjectionPoint(42);
%PrepareFunctionForOptimization(f18);
FuzzerInjectionPoint(43);
f18();
FuzzerInjectionPoint(44);
const v40 = f18();
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(46);
let v41 = f18();
FuzzerInjectionPoint(47);
[v35,v41,...BigInt64Array] = v38;
FuzzerInjectionPoint(48);
new Uint32Array(v40, 2455, v41);
FuzzerInjectionPoint(49);
new Date();
FuzzerInjectionPoint(50);
new WeakMap();
FuzzerInjectionPoint(51);
[-16,331888118,52077,536870912,-2147483649,536870887,-1565868922,0,-21341,7];
FuzzerInjectionPoint(52);
[8,1000,-128,-2147483648,245275931,-14];
FuzzerInjectionPoint(53);
[-11,1024,15,3];
FuzzerInjectionPoint(54);
[536870888,697999288,4,-16,1000,6,127];
FuzzerInjectionPoint(55);
[4096,-25476,-1845216104,747368961,536870888,10,1754060307];
FuzzerInjectionPoint(56);
const v56 = { maxByteLength: 862 };
FuzzerInjectionPoint(57);
class C57 {

    static set h(a59) {
FuzzerInjectionPoint(59);
    }

}
FuzzerInjectionPoint(61);
for (let v60 = 0; v60 < 5; v60++) {
FuzzerInjectionPoint(62);
    C57["p" + v60] = v60;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
[512,-2147483647,-65535,65535,7];
FuzzerInjectionPoint(65);
Date.parse(512);
FuzzerInjectionPoint(66);
function f70(a71, a72, a73) {
FuzzerInjectionPoint(67);
    const v74 = {

        3947: a71,

        [1467691842n]: a71,

        68: a72,

        256: -65536n,

        [a71]: "exec",

    };
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
f70(1467691842n);
FuzzerInjectionPoint(76);
const v76 = /()7/dvsgi;
FuzzerInjectionPoint(77);
const v78 = {};
FuzzerInjectionPoint(78);
const v79 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(79);
const v82 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(80);
const v83 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(81);
const v84 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(82);
class C85 {

    2981 = v83;

    static #o(a87, a88, a89, a90) {
FuzzerInjectionPoint(85);
        for (let v91 = 0; v91 < 32; v91++) {
FuzzerInjectionPoint(86);
            v82["p" + v91] = v91;
FuzzerInjectionPoint(87);
        }
FuzzerInjectionPoint(88);
        return v79;
FuzzerInjectionPoint(89);
    }

    9 = 4294967295n;

    static 9 = v84;

    static 6 = v79;

}
FuzzerInjectionPoint(94);
const v94 = new C85();
FuzzerInjectionPoint(95);
const v95 = %WasmArray();
FuzzerInjectionPoint(96);
let v96 = 0;
FuzzerInjectionPoint(97);
while (v96 < 9) {
FuzzerInjectionPoint(98);
    let v99;
FuzzerInjectionPoint(99);
    try { v99 = v84.toSpliced(v94, ...v83, ...4294967295n, v95); } catch (e) {}
FuzzerInjectionPoint(100);
    new Array(36);
FuzzerInjectionPoint(101);
    function F103(a105, a106, a107) {
FuzzerInjectionPoint(102);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(103);
        this.c = v99;
FuzzerInjectionPoint(104);
        this.a = 1137335585n;
FuzzerInjectionPoint(105);
    }
FuzzerInjectionPoint(106);
    const v108 = new F103(Array, v99, v84);
FuzzerInjectionPoint(107);
    new F103(v108, 4294967295n, v99);
FuzzerInjectionPoint(108);
    new F103(v8, v99, v84);
FuzzerInjectionPoint(109);
    v96++;
FuzzerInjectionPoint(110);
}
FuzzerInjectionPoint(111);
v76[268435439] ??= -2028408876;
FuzzerInjectionPoint(112);
const v114 = [-12,-54485,-646522833,-2147483649,2129450216,10278,-4294967297];
FuzzerInjectionPoint(113);
const v115 = [-1742816516,-40008];
FuzzerInjectionPoint(114);
const v116 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(115);
const v118 = new WeakMap();
FuzzerInjectionPoint(116);
function f119(a120, a121, a122) {
FuzzerInjectionPoint(117);
    const v123 = {

        ..."random",

        __proto__: "1073741823",

        [v118]: a121,

        d: v116,

        10000: "1073741823",

        0: a120,

        ...a121,

        g: a120,

        c: a121,

        e: v115,

        ...v114,

        ...v116,

        b: "toTimeString",

    };
FuzzerInjectionPoint(132);
    return v123;
FuzzerInjectionPoint(133);
}
FuzzerInjectionPoint(134);
class C125 {

}
FuzzerInjectionPoint(136);
class C127 {

}
FuzzerInjectionPoint(138);
class C128 extends C127 {

}
FuzzerInjectionPoint(140);
const v129 = { c: C128, __proto__: C127, ["268435456"]: C127 };
FuzzerInjectionPoint(141);
Math.cos(-8.667501055480269);