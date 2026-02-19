
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-4096,536870912];
FuzzerInjectionPoint(2);
[5,1,1024,536870912,256];
FuzzerInjectionPoint(3);
const v2 = [1073741824,4,12,-2147483649,-2147483647,3,3,5,7,8];
FuzzerInjectionPoint(4);
const v5 = new BigUint64Array(1548);
FuzzerInjectionPoint(5);
new Uint32Array(16);
FuzzerInjectionPoint(6);
let v9 = 13;
FuzzerInjectionPoint(7);
const v11 = new Uint8ClampedArray(v9);
FuzzerInjectionPoint(8);
Array(1000);
FuzzerInjectionPoint(9);
class C16 {

    #toString(a18) {
FuzzerInjectionPoint(11);
    }

    static #b;

    #d = 5;

    static 7;

    b;

}
FuzzerInjectionPoint(17);
new C16();
FuzzerInjectionPoint(18);
new C16();
FuzzerInjectionPoint(19);
new C16();
FuzzerInjectionPoint(20);
let v22 = 9;
FuzzerInjectionPoint(21);
v2[8] = v22;
FuzzerInjectionPoint(22);
let v23 = 1000 | BigUint64Array;
FuzzerInjectionPoint(23);
[v9,...v23] = v5;
FuzzerInjectionPoint(24);
[5,1024,255,-34217,13,-1,9007199254740992,43090,832478950];
FuzzerInjectionPoint(25);
[2];
FuzzerInjectionPoint(26);
[1415053044,-9007199254740990,9007199254740990];
FuzzerInjectionPoint(27);
new Float64Array(v22);
FuzzerInjectionPoint(28);
const v30 = new BigUint64Array(128);
FuzzerInjectionPoint(29);
let v31 = 459;
FuzzerInjectionPoint(30);
v22 <<= 6232;
FuzzerInjectionPoint(31);
v23 ^ 1000;
FuzzerInjectionPoint(32);
const t31 = {};
FuzzerInjectionPoint(33);
t31.d = 1000000000.0;
FuzzerInjectionPoint(34);
const v37 = {};
FuzzerInjectionPoint(35);
v37.d = 1000000000.0;
FuzzerInjectionPoint(36);
v37.g = 2147483649;
FuzzerInjectionPoint(37);
const v38 = {};
FuzzerInjectionPoint(38);
v38.d = 1000000000.0;
FuzzerInjectionPoint(39);
v38.g = 2147483649;
FuzzerInjectionPoint(40);
v38.c = v11;
FuzzerInjectionPoint(41);
const v39 = {};
FuzzerInjectionPoint(42);
v39.d = 1000000000.0;
FuzzerInjectionPoint(43);
v39.g = 2147483649;
FuzzerInjectionPoint(44);
v39.c = v30;
FuzzerInjectionPoint(45);
const v40 = new BigUint64Array(v31);
FuzzerInjectionPoint(46);
const v42 = Array(8);
FuzzerInjectionPoint(47);
let v44 = 9007199254740992;
FuzzerInjectionPoint(48);
function F48(a50, a51) {
FuzzerInjectionPoint(49);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
const v52 = new F48(1e-15, 127n);
FuzzerInjectionPoint(52);
try {
FuzzerInjectionPoint(53);
    v52.trimEnd();
FuzzerInjectionPoint(54);
} catch(e54) {
FuzzerInjectionPoint(55);
    e54.stack;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
function F57(a59, a60, a61) {
FuzzerInjectionPoint(58);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
new F57(Float32Array, v52, v52);
FuzzerInjectionPoint(61);
!556.780688851456;
FuzzerInjectionPoint(62);
v31++;
FuzzerInjectionPoint(63);
Math.abs();
FuzzerInjectionPoint(64);
++v44;
FuzzerInjectionPoint(65);
try { v42.findIndex(v42); } catch (e) {}
FuzzerInjectionPoint(66);
class C69 {

}
FuzzerInjectionPoint(68);
C69.name = C69;
FuzzerInjectionPoint(69);
const v70 = C69.__proto__;
FuzzerInjectionPoint(70);
v70.d = v70;
FuzzerInjectionPoint(71);
const v72 = new BigInt64Array();
FuzzerInjectionPoint(72);
const v74 = new Int32Array();
FuzzerInjectionPoint(73);
function f75(a76, a77, a78) {
FuzzerInjectionPoint(74);
    const v82 = {

        [a76](a80, a81) {
FuzzerInjectionPoint(76);
        },

        __proto__: v72,

        ...v74,

    };
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
f75();
FuzzerInjectionPoint(82);
v70();
FuzzerInjectionPoint(83);
new Map();
FuzzerInjectionPoint(84);
const t83 = "-9223372036854775807";
FuzzerInjectionPoint(85);
t83[v40] = v22;
FuzzerInjectionPoint(86);
try { C69.keyFor(8, v22, Array, v22); } catch (e) {}
FuzzerInjectionPoint(87);
Symbol.toPrimitive;
FuzzerInjectionPoint(88);
const v91 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(94);
const v95 = {

    set a(a94) {
FuzzerInjectionPoint(96);
    },

};
FuzzerInjectionPoint(98);
let v96 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(99);
v96 &= v96;
FuzzerInjectionPoint(100);
const v105 = {

    [5](a98) {
FuzzerInjectionPoint(102);
    },

    c: v42,

    get g() {
FuzzerInjectionPoint(105);
        function f101(a102, a103) {
FuzzerInjectionPoint(106);
            Object.defineProperty(a102, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(107);
        }
FuzzerInjectionPoint(108);
        Math.log();
FuzzerInjectionPoint(109);
    },

    type: "minor",

};
FuzzerInjectionPoint(112);
gc(v105);
FuzzerInjectionPoint(113);
for (let v107 = 0; v107 < 5; v107++) {
FuzzerInjectionPoint(114);
    function f108() {
FuzzerInjectionPoint(115);
        return f108;
FuzzerInjectionPoint(116);
    }
FuzzerInjectionPoint(117);
}