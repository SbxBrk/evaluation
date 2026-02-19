
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
new Uint8Array(4096);
FuzzerInjectionPoint(4);
const v6 = new BigInt64Array(142);
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    const v14 = {

        p(a10, a11) {
FuzzerInjectionPoint(8);
            this.d = this;
FuzzerInjectionPoint(9);
            let v12 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(10);
            try { v12.valueOf(); } catch (e) {}
FuzzerInjectionPoint(11);
            return v12;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    const v16 = v14["p"]();
FuzzerInjectionPoint(15);
    let v17;
FuzzerInjectionPoint(16);
    try { v17 = v16.valueOf(); } catch (e) {}
FuzzerInjectionPoint(17);
    const v18 = v16.constructor;
FuzzerInjectionPoint(18);
    try { new v18(2147483649); } catch (e) {}
FuzzerInjectionPoint(19);
    const v21 = {

        f: BigInt64Array,

        __proto__: v6,

        d: v17,

        a: v16,

        g: f0,

        get f() {
FuzzerInjectionPoint(26);
            return this;
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    return f8;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v22 = f8();
FuzzerInjectionPoint(32);
function f23(a24, a25) {
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(34);
    const v26 = v22();
FuzzerInjectionPoint(35);
    v26.caller = v26;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v28 = 16 - 16;
FuzzerInjectionPoint(38);
Uint32Array.BYTES_PER_ELEMENT = Uint32Array;
FuzzerInjectionPoint(39);
const v31 = {};
FuzzerInjectionPoint(40);
const v33 = f8(WeakMap);
FuzzerInjectionPoint(41);
const v35 = new Set();
FuzzerInjectionPoint(42);
v35.size /= v33;
FuzzerInjectionPoint(43);
class C36 extends Date {

}
FuzzerInjectionPoint(45);
function F37(a39) {
FuzzerInjectionPoint(46);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
class C40 extends F37 {

}
FuzzerInjectionPoint(50);
function f42() {
FuzzerInjectionPoint(51);
    const v51 = {

        set e(a46) {
FuzzerInjectionPoint(53);
        },

        ..."Ru",

        p(a48, a49) {
FuzzerInjectionPoint(56);
            let v50 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(57);
        },

    };
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
f42();
FuzzerInjectionPoint(61);
function f53(a54, a55) {
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f53(f42);
FuzzerInjectionPoint(64);
function f59() {
FuzzerInjectionPoint(65);
    const v60 = { ...null, __proto__: null };
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f59();
FuzzerInjectionPoint(68);
const t66 = [2.220446049250313e-16];
FuzzerInjectionPoint(69);
t66.length = 3698;
FuzzerInjectionPoint(70);
const v74 = {

    f: -4294967295,

    [-4294967295](a73) {
FuzzerInjectionPoint(73);
    },

};
FuzzerInjectionPoint(75);
v74[65536] = v74;
FuzzerInjectionPoint(76);
Int32Array.valueOf = f59;
FuzzerInjectionPoint(77);
function F76(a78) {
FuzzerInjectionPoint(78);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
gc();
FuzzerInjectionPoint(81);
const v85 = new Uint32Array(16);
FuzzerInjectionPoint(82);
v85[1] ^= 65535;
FuzzerInjectionPoint(83);
let v86;
FuzzerInjectionPoint(84);
try { v86 = new C36(); } catch (e) {}
FuzzerInjectionPoint(85);
v35.size = 142;
FuzzerInjectionPoint(86);
v86 &= v86;
FuzzerInjectionPoint(87);
function F87(a89, a90, a91, a92) {
FuzzerInjectionPoint(88);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(89);
    this.g = a92;
FuzzerInjectionPoint(90);
    this.c = a91;
FuzzerInjectionPoint(91);
}
FuzzerInjectionPoint(92);
new F87(v28, 142, 4096, 16);
FuzzerInjectionPoint(93);
new F87(16, 16, 16, 16);
FuzzerInjectionPoint(94);
new F87(65535, 2147483649, v86, v28);
FuzzerInjectionPoint(95);
const v98 = new Int16Array([0.0467899275883934,-1000000000000.0]);
FuzzerInjectionPoint(96);
v98[1] = v98;
FuzzerInjectionPoint(97);
new Uint32Array(16);
FuzzerInjectionPoint(98);
const v103 = [-Infinity,-1000000000.0,-4.0,7.451107278660505,-1.4904073602501693e+308,-815.2448222965505,0.9847189811252784,0.6796754154741181,2.2077310757921804,NaN];
FuzzerInjectionPoint(99);
let v104 = 6;
FuzzerInjectionPoint(100);
v104 < v104;
FuzzerInjectionPoint(101);
const v107 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(107);
v107.exports.d;
FuzzerInjectionPoint(108);
13 & 13;
FuzzerInjectionPoint(109);
v104 -= 13;
FuzzerInjectionPoint(110);
function F112(a114) {
FuzzerInjectionPoint(111);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
const v118 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(114);
new Float32Array(F112, ...v118, 4096);
FuzzerInjectionPoint(115);
-122;
FuzzerInjectionPoint(116);
const v122 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(117);
v122[102] = 122;
FuzzerInjectionPoint(118);
const v123 = [0.5157787241363359,-0.0,0.9978323768087467,Infinity,-2.787219375052656,715254.9294667249];
FuzzerInjectionPoint(119);
new Date();
FuzzerInjectionPoint(120);
class C126 {

}
FuzzerInjectionPoint(122);
const v134 = {

    toString(a132, a133) {
FuzzerInjectionPoint(124);
    },

    __proto__: "n",

    d: "maxByteLength",

    a: "536870887",

    ["B2uA"]: 4096,

    f: 4096,

    g: "12",

    e: "B2uA",

    h: "536870887",

};
FuzzerInjectionPoint(134);
v103[65536] = v123;
FuzzerInjectionPoint(135);
const v136 = {

    [v103]: v103,

    __proto__: v123,

    a: 142,

    maxByteLength: 142,

    d: v122,

    get b() {
FuzzerInjectionPoint(142);
    },

};