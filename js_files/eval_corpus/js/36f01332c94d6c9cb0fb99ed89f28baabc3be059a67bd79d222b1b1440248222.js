
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
new Set();
FuzzerInjectionPoint(4);
const v5 = new BigInt64Array(1120);
FuzzerInjectionPoint(5);
let v7 = 2147483647;
FuzzerInjectionPoint(6);
v5.valueOf = f0;
FuzzerInjectionPoint(7);
v5.length **= v7;
FuzzerInjectionPoint(8);
const v10 = new Uint16Array(10);
FuzzerInjectionPoint(9);
const v13 = new Uint32Array(14);
FuzzerInjectionPoint(10);
new Float32Array(1543);
FuzzerInjectionPoint(11);
const v22 = new SharedArrayBuffer(85, { maxByteLength: 85 });
FuzzerInjectionPoint(12);
new Int8Array(v22);
FuzzerInjectionPoint(13);
class C26 extends Date {

    constructor(a28) {
FuzzerInjectionPoint(15);
        super(v7);
FuzzerInjectionPoint(16);
        v7 %= -4294967295;
FuzzerInjectionPoint(17);
        for (let v29 = 0; v29 < 100; v29++) {
FuzzerInjectionPoint(18);
            Date(v7);
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        v10.__proto__ = v13;
FuzzerInjectionPoint(21);
        Object.defineProperty(this, "f", { configurable: true, set: f0 });
FuzzerInjectionPoint(22);
        new Uint32Array(C26);
FuzzerInjectionPoint(23);
        %VerifyType(this);
FuzzerInjectionPoint(24);
        Math.atan2(v10, -9007199254740991);
FuzzerInjectionPoint(25);
        -4294967295 / -9007199254740991;
FuzzerInjectionPoint(26);
        Math.log(v10);
FuzzerInjectionPoint(27);
        ~7.148771486947083e+307;
FuzzerInjectionPoint(28);
        (-1094683603) ** -1094683603;
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
new C26(C26);
FuzzerInjectionPoint(32);
new C26();
FuzzerInjectionPoint(33);
new C26();
FuzzerInjectionPoint(34);
function f44() {
FuzzerInjectionPoint(35);
    return -4294967295;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
new BigInt64Array(1876);
FuzzerInjectionPoint(38);
const v49 = [-Infinity,-3.0,-908.1986560703774,0.01019690004653151,-1.243461724394417e+307,1.0,1.6051524406560897e+308,-1000.0,NaN];
FuzzerInjectionPoint(39);
[-1000000.0,-892.008044155704,0.5268205679540252,0.8181032004467159,854.2557257679302,-2.220446049250313e-16,1.0,-485.23640700516717,Infinity];
FuzzerInjectionPoint(40);
const v52 = {};
FuzzerInjectionPoint(41);
v49 % Uint8Array;
FuzzerInjectionPoint(42);
const v59 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x05, 0x05, 0xA8, 0xEA, 0x0F, 0x06, 0x12, 0x02, 0x7E, 0x00,

    0x42, 0xC1, 0xFF, 0xD8, 0xDC, 0x07, 0x0B, 0x7D, 0x01, 0x43,

    0xEF, 0x83, 0x31, 0xC0, 0x0B, 0x07, 0x0D, 0x02, 0x03, 0x77,

    0x67, 0x30, 0x03, 0x00, 0x03, 0x77, 0x67, 0x31, 0x03, 0x01,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(51);
v59.exports;
FuzzerInjectionPoint(52);
let v61 = undefined;
FuzzerInjectionPoint(53);
function f62(a63) {
FuzzerInjectionPoint(54);
    const v64 = {};
FuzzerInjectionPoint(55);
    v64.b = v64;
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
v61 = f62;
FuzzerInjectionPoint(58);
new Uint32Array();
FuzzerInjectionPoint(59);
class C70 {

    4294967296;

    static {
FuzzerInjectionPoint(62);
    }

    [-44937n];

}
FuzzerInjectionPoint(65);
new Int16Array(5);
FuzzerInjectionPoint(66);
function f76() {
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
class C77 {

}
FuzzerInjectionPoint(70);
class C78 extends C77 {

}
FuzzerInjectionPoint(72);
const v79 = {};
FuzzerInjectionPoint(73);
const v82 = new Int32Array(3);
FuzzerInjectionPoint(74);
function F83() {
FuzzerInjectionPoint(75);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(76);
    try {
FuzzerInjectionPoint(77);
    } catch(e85) {
FuzzerInjectionPoint(78);
    }
FuzzerInjectionPoint(79);
    class C86 {

    }
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
new F83();
FuzzerInjectionPoint(83);
for (const v89 in v82) {
FuzzerInjectionPoint(84);
}