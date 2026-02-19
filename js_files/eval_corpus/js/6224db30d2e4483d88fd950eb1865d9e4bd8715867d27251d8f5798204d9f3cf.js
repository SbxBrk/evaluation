
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    a;

    constructor(a4) {
FuzzerInjectionPoint(4);
        super.b = a4;
FuzzerInjectionPoint(5);
    }

    static b;

    #o(a6, a7) {
FuzzerInjectionPoint(8);
    }

    static d = 1000000.0;

    static f = 1000000.0;

    512;

}
FuzzerInjectionPoint(13);
const v8 = new C2("d");
FuzzerInjectionPoint(14);
new C2(v8);
FuzzerInjectionPoint(15);
const v10 = new C2(C2);
FuzzerInjectionPoint(16);
class C11 extends C2 {

    static #e;

    static #n(a13, a14) {
FuzzerInjectionPoint(19);
        super[a13] = 1000000.0;
FuzzerInjectionPoint(20);
        C2(C2, v10);
FuzzerInjectionPoint(21);
    }

    #g = 1000000.0;

    #d = v8;

    #c;

}
FuzzerInjectionPoint(26);
const v16 = new C11();
FuzzerInjectionPoint(27);
new C11();
FuzzerInjectionPoint(28);
new C11();
FuzzerInjectionPoint(29);
[-41209,-1,229084704,1024,7,-23296,-7,129,2147483648];
FuzzerInjectionPoint(30);
[-55884,-16,128,-8,1073741824,16,-802846035,-19407,2,4];
FuzzerInjectionPoint(31);
[536870888,-9223372036854775807,-4294967297];
FuzzerInjectionPoint(32);
class C23 {

    #toString(a25) {
FuzzerInjectionPoint(34);
    }

    static #b;

    #d = 5;

    static 7;

    b;

}
FuzzerInjectionPoint(40);
new C23();
FuzzerInjectionPoint(41);
new C23();
FuzzerInjectionPoint(42);
new C23();
FuzzerInjectionPoint(43);
let v29 = 9;
FuzzerInjectionPoint(44);
new Float64Array(v29);
FuzzerInjectionPoint(45);
new BigUint64Array(128);
FuzzerInjectionPoint(46);
let v35 = 459;
FuzzerInjectionPoint(47);
v29 <<= 5;
FuzzerInjectionPoint(48);
const v36 = new BigUint64Array(v35);
FuzzerInjectionPoint(49);
const v39 = Array(8);
FuzzerInjectionPoint(50);
function F44(a46, a47) {
FuzzerInjectionPoint(51);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
const v48 = new F44(1e-15, 127n);
FuzzerInjectionPoint(54);
try {
FuzzerInjectionPoint(55);
    v48.trimEnd();
FuzzerInjectionPoint(56);
} catch(e50) {
FuzzerInjectionPoint(57);
    e50.stack;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
function F53(a55, a56, a57) {
FuzzerInjectionPoint(60);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
new F53(Float32Array, v48, v48);
FuzzerInjectionPoint(63);
!556.780688851456;
FuzzerInjectionPoint(64);
v35++;
FuzzerInjectionPoint(65);
Math.abs();
FuzzerInjectionPoint(66);
try { v39.findIndex(v39); } catch (e) {}
FuzzerInjectionPoint(67);
class C64 {

}
FuzzerInjectionPoint(69);
C64.name = C64;
FuzzerInjectionPoint(70);
const v65 = C64.__proto__;
FuzzerInjectionPoint(71);
v65.d = v65;
FuzzerInjectionPoint(72);
const v67 = new BigInt64Array();
FuzzerInjectionPoint(73);
const v69 = new Int32Array();
FuzzerInjectionPoint(74);
function f70(a71, a72, a73) {
FuzzerInjectionPoint(75);
    const v77 = {

        [a71](a75, a76) {
FuzzerInjectionPoint(77);
        },

        [v16]: a73,

        __proto__: v67,

        ...v69,

    };
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
f70();
FuzzerInjectionPoint(84);
v65();
FuzzerInjectionPoint(85);
new Map();
FuzzerInjectionPoint(86);
const t85 = "-9223372036854775807";
FuzzerInjectionPoint(87);
t85[v36] = v29;
FuzzerInjectionPoint(88);
try { C64.keyFor(8, v29, Array, v29); } catch (e) {}
FuzzerInjectionPoint(89);
Symbol.toPrimitive;
FuzzerInjectionPoint(90);
const v85 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(96);
const v88 = {

    set a(a87) {
FuzzerInjectionPoint(98);
    },

};
FuzzerInjectionPoint(100);
let v89 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(101);
v89 &= v89;