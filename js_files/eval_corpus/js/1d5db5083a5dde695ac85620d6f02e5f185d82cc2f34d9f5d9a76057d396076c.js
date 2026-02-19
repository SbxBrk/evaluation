
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
new Uint8Array(4096);
FuzzerInjectionPoint(4);
new BigInt64Array(142);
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
    try { v16.valueOf(); } catch (e) {}
FuzzerInjectionPoint(16);
    const v18 = v16.constructor;
FuzzerInjectionPoint(17);
    try { new v18(2147483649); } catch (e) {}
FuzzerInjectionPoint(18);
    const v21 = {

        get f() {
FuzzerInjectionPoint(20);
            return this;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return f8;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v22 = f8();
FuzzerInjectionPoint(26);
function f23(a24, a25) {
FuzzerInjectionPoint(27);
    %OptimizeFunctionOnNextCall(v22);
FuzzerInjectionPoint(28);
    const v26 = v22();
FuzzerInjectionPoint(29);
    v26.caller = v26;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
16 - 16;
FuzzerInjectionPoint(32);
Uint32Array.BYTES_PER_ELEMENT = Uint32Array;
FuzzerInjectionPoint(33);
const v31 = {};
FuzzerInjectionPoint(34);
const v33 = f8(WeakMap);
FuzzerInjectionPoint(35);
const v35 = new Set();
FuzzerInjectionPoint(36);
v35.size /= v33;
FuzzerInjectionPoint(37);
class C36 extends Date {

}
FuzzerInjectionPoint(39);
function F37(a39) {
FuzzerInjectionPoint(40);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
class C40 extends F37 {

}
FuzzerInjectionPoint(44);
const v44 = new Uint32Array(16);
FuzzerInjectionPoint(45);
v44[1] ^= 65535;
FuzzerInjectionPoint(46);
try { new C36(); } catch (e) {}
FuzzerInjectionPoint(47);
const v48 = new Int16Array([0.0467899275883934,-1000000000000.0]);
FuzzerInjectionPoint(48);
v48[1] = v48;
FuzzerInjectionPoint(49);
new Uint32Array(16);
FuzzerInjectionPoint(50);
const v53 = [-Infinity,-1000000000.0,-4.0,7.451107278660505,-1.4904073602501693e+308,-815.2448222965505,0.9847189811252784,0.6796754154741181,2.2077310757921804,NaN];
FuzzerInjectionPoint(51);
let v54 = 6;
FuzzerInjectionPoint(52);
v54 < v54;
FuzzerInjectionPoint(53);
13 & 13;
FuzzerInjectionPoint(54);
v54 -= 13;
FuzzerInjectionPoint(55);
function F58(a60) {
FuzzerInjectionPoint(56);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
const v64 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(59);
new Float32Array(F58, ...v64, 4096);
FuzzerInjectionPoint(60);
-122;
FuzzerInjectionPoint(61);
const v68 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(62);
v68[102] = 122;
FuzzerInjectionPoint(63);
const v69 = [0.5157787241363359,-0.0,0.9978323768087467,Infinity,-2.787219375052656,715254.9294667249];
FuzzerInjectionPoint(64);
new Date();
FuzzerInjectionPoint(65);
class C72 {

}
FuzzerInjectionPoint(67);
const v80 = {

    toString(a78, a79) {
FuzzerInjectionPoint(69);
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
FuzzerInjectionPoint(79);
v53[65536] = v69;
FuzzerInjectionPoint(80);
const v82 = {

    [v53]: v53,

    __proto__: v69,

    a: 142,

    maxByteLength: 142,

    d: v68,

    get b() {
FuzzerInjectionPoint(87);
    },

};