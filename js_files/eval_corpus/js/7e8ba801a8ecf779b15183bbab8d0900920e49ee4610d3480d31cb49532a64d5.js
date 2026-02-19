
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-969925.3654933245,1.0,1000000000.0,-316259.3053902319,1e-15,7.283511661270154];
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    let v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v5--;
FuzzerInjectionPoint(5);
    return -49445;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(8);
Object.defineProperty(v3, v8, { enumerable: true, value: f4 });
FuzzerInjectionPoint(9);
let v9 = [-949.6080693836228,-6.477964168972774,1000000000.0,-1e-15,Infinity,1.7976931348623157e+308];
FuzzerInjectionPoint(10);
const v10 = [-Infinity,-Infinity,1000000.0,1.4294515788804321e+308,-1.0,0.0];
FuzzerInjectionPoint(11);
class C14 {

    static {
FuzzerInjectionPoint(13);
        try { new this(); } catch (e) {}
FuzzerInjectionPoint(14);
        v9 = this;
FuzzerInjectionPoint(15);
        new Proxy(v9, {});
FuzzerInjectionPoint(16);
    }

    #c = 16;

    5 = 1073741825n;

    89;

    static [v3];

}
FuzzerInjectionPoint(22);
const v20 = new C14();
FuzzerInjectionPoint(23);
new C14();
FuzzerInjectionPoint(24);
new C14();
FuzzerInjectionPoint(25);
class C24 {

    a = v20;

    b = v8;

}
FuzzerInjectionPoint(29);
let v25 = new C24();
FuzzerInjectionPoint(30);
Math.min(v25 = v20);
FuzzerInjectionPoint(31);
Math.acos(v25);
FuzzerInjectionPoint(32);
-2147483649 << v25;
FuzzerInjectionPoint(33);
const v32 = -v25;
FuzzerInjectionPoint(34);
new C24();
FuzzerInjectionPoint(35);
new C24();
FuzzerInjectionPoint(36);
const v36 = new Int16Array(8);
FuzzerInjectionPoint(37);
5 >> 5;
FuzzerInjectionPoint(38);
function f40(a41) {
FuzzerInjectionPoint(39);
    v36[v8] = 3n;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
Object.defineProperty(BigUint64Array, "g", { configurable: true, set: f40 });
FuzzerInjectionPoint(42);
BigUint64Array.g = 8;
FuzzerInjectionPoint(43);
const v42 = new BigUint64Array(5);
FuzzerInjectionPoint(44);
function f43(a44, a45) {
FuzzerInjectionPoint(45);
    let v46 = new WebAssembly.Global({ value: "i32", mutable: false }, -2038620981);
FuzzerInjectionPoint(46);
    function f47() {
FuzzerInjectionPoint(47);
        return Symbol;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    Object.defineProperty(v46, "valueOf", { writable: true, enumerable: true, get: f47 });
FuzzerInjectionPoint(50);
    v46.valueOf(v46, v46);
FuzzerInjectionPoint(51);
    return a45;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
v42.valueOf = f43;
FuzzerInjectionPoint(54);
v42[4];
FuzzerInjectionPoint(55);
~67;
FuzzerInjectionPoint(56);
const v53 = new Uint8ClampedArray(67);
FuzzerInjectionPoint(57);
let v54;
FuzzerInjectionPoint(58);
try { v54 = v53.find(v42); } catch (e) {}
FuzzerInjectionPoint(59);
const v55 = [v42,Uint8ClampedArray,8];
FuzzerInjectionPoint(60);
v55.toString = f43;
FuzzerInjectionPoint(61);
v55[2] = v55;
FuzzerInjectionPoint(62);
try { Int16Array.toReversed(); } catch (e) {}
FuzzerInjectionPoint(63);
const v57 = [Int16Array,BigUint64Array,BigUint64Array];
FuzzerInjectionPoint(64);
class C58 {

    static f;

    [v54];

    #d = v54;

    6 = v36;

    130;

    #c;

    static #o(a60, a61) {
FuzzerInjectionPoint(72);
        let v62 = -4294967296;
FuzzerInjectionPoint(73);
        v57 && --v62;
FuzzerInjectionPoint(74);
        !v62;
FuzzerInjectionPoint(75);
        return Int16Array;
FuzzerInjectionPoint(76);
    }

    static #g;

    static b;

    static c;

    static #h = v57;

    get a() {
FuzzerInjectionPoint(82);
        const v67 = super.c;
FuzzerInjectionPoint(83);
        try { v67(f4, v8); } catch (e) {}
FuzzerInjectionPoint(84);
        return v32;
FuzzerInjectionPoint(85);
    }

}
FuzzerInjectionPoint(87);
function f69(a70, a71) {
FuzzerInjectionPoint(88);
    const v99 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x1C,

        0x04, 0x60, 0x0A, 0x7D, 0x7C, 0x7E, 0x7F, 0x7D, 0x7C, 0x7E,

        0x7F, 0x7C, 0x7E, 0x00, 0x60, 0x02, 0x7F, 0x7E, 0x00, 0x60,

        0x00, 0x00, 0x60, 0x02, 0x7C, 0x7F, 0x01, 0x7D, 0x03, 0x02,

        0x01, 0x03, 0x04, 0x07, 0x02, 0x70, 0x00, 0x0A, 0x70, 0x00,

        0x0A, 0x05, 0x01, 0x00, 0x0D, 0x09, 0x04, 0x00, 0x00, 0x00,

        0x01, 0x00, 0x02, 0x00, 0x02, 0x06, 0x0B, 0x02, 0x7F, 0x01,

        0x41, 0x08, 0x0B, 0x7F, 0x01, 0x41, 0x08, 0x0B, 0x07, 0x1E,

        0x05, 0x02, 0x77, 0x30, 0x00, 0x00, 0x03, 0x77, 0x67, 0x30,

        0x03, 0x00, 0x03, 0x77, 0x67, 0x31, 0x03, 0x01, 0x03, 0x77,

        0x74, 0x30, 0x01, 0x00, 0x03, 0x77, 0x74, 0x31, 0x01, 0x01,

        0x09, 0x01, 0x00, 0x0A, 0xA3, 0x01, 0x01, 0xA0, 0x01, 0x10,

        0x01, 0x7D, 0x01, 0x7C, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7E,

        0x01, 0x7E, 0x01, 0x7F, 0x01, 0x7E, 0x01, 0x7D, 0x01, 0x7C,

        0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7E, 0x01, 0x7E, 0x01, 0x7E,

        0x01, 0x7F, 0x43, 0x00, 0x00, 0x40, 0xC0, 0x21, 0x02, 0x44,

        0xAC, 0x60, 0x66, 0x0F, 0x63, 0xE5, 0x60, 0xC0, 0x21, 0x03,

        0x43, 0x00, 0x00, 0x00, 0x00, 0x21, 0x04, 0x43, 0xAC, 0xD8,

        0x1C, 0x44, 0x21, 0x05, 0x42, 0x80, 0x80, 0x80, 0x80, 0x7F,

        0x21, 0x06, 0x42, 0xFF, 0xFF, 0xFF, 0xFF, 0x6F, 0x21, 0x07,

        0x41, 0x87, 0xB1, 0x7C, 0x21, 0x08, 0x42, 0x81, 0x80, 0x7C,

        0x21, 0x09, 0x43, 0x00, 0x00, 0x40, 0xC0, 0x21, 0x0A, 0x44,

        0x56, 0x46, 0xED, 0x64, 0x17, 0x2A, 0xD8, 0x3F, 0x21, 0x0B,

        0x44, 0xE0, 0xA8, 0x76, 0xFE, 0x77, 0x87, 0xF2, 0x3F, 0x21,

        0x0C, 0x44, 0x56, 0x9D, 0x8C, 0x43, 0x2A, 0x4A, 0x18, 0xC0,

        0x21, 0x0D, 0x42, 0x99, 0xB7, 0x89, 0xAB, 0x7A, 0x21, 0x0E,

        0x42, 0xFF, 0x01, 0x21, 0x0F, 0x42, 0xD3, 0xC1, 0xC0, 0xFD,

        0x05, 0x21, 0x10, 0x20, 0x08, 0xC1, 0x21, 0x11, 0x0B,

    ])));
FuzzerInjectionPoint(118);
    return Int16Array;
FuzzerInjectionPoint(119);
}
FuzzerInjectionPoint(120);
C58.constructor = f69;
FuzzerInjectionPoint(121);
const v100 = C58?.constructor;
FuzzerInjectionPoint(122);
try { new v100(8); } catch (e) {}
FuzzerInjectionPoint(123);
C58.prototype = C58;
FuzzerInjectionPoint(124);
new C58();
FuzzerInjectionPoint(125);
const v103 = new C58();
FuzzerInjectionPoint(126);
v103.constructor = f69;
FuzzerInjectionPoint(127);
const v104 = v103?.constructor;
FuzzerInjectionPoint(128);
try { new v104(); } catch (e) {}
FuzzerInjectionPoint(129);
let v106;
FuzzerInjectionPoint(130);
try { v106 = v103.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(131);
const v107 = new C58();
FuzzerInjectionPoint(132);
function f108(a109) {
FuzzerInjectionPoint(133);
    const v111 = [Reflect,Reflect,Reflect,-1];
FuzzerInjectionPoint(134);
    Reflect.construct(v100, v111, a109);
FuzzerInjectionPoint(135);
    return v111;
FuzzerInjectionPoint(136);
}
FuzzerInjectionPoint(137);
v107.constructor = f108;
FuzzerInjectionPoint(138);
const v113 = v107?.constructor;
FuzzerInjectionPoint(139);
try { new v113(); } catch (e) {}
FuzzerInjectionPoint(140);
class C116 {

    o(a118) {
FuzzerInjectionPoint(142);
        this[Symbol.toStringTag] = v3;
FuzzerInjectionPoint(143);
        const t172 = "name";
FuzzerInjectionPoint(144);
        t172[this] **= a118;
FuzzerInjectionPoint(145);
    }

}
FuzzerInjectionPoint(147);
const v121 = new C116();
FuzzerInjectionPoint(148);
v121[Symbol.toStringTag] = v20;
FuzzerInjectionPoint(149);
try { v121.o(); } catch (e) {}
FuzzerInjectionPoint(150);
f108 & v10;
FuzzerInjectionPoint(151);
new Float64Array(16);
FuzzerInjectionPoint(152);
new Int16Array(2165);
FuzzerInjectionPoint(153);
new Uint8Array(2176);
FuzzerInjectionPoint(154);
const v135 = v107?.__defineGetter__;
FuzzerInjectionPoint(155);
function f136(a137, a138) {
FuzzerInjectionPoint(156);
    new Proxy(a137, { apply: f108, getPrototypeOf: Symbol });
FuzzerInjectionPoint(157);
    return v103;
FuzzerInjectionPoint(158);
}
FuzzerInjectionPoint(159);
v135[Symbol.toPrimitive] = f136;
FuzzerInjectionPoint(160);
v135.toString = f69;
FuzzerInjectionPoint(161);
const v144 = v135?.constructor;
FuzzerInjectionPoint(162);
try { new v144(v135); } catch (e) {}
FuzzerInjectionPoint(163);
let v146;
FuzzerInjectionPoint(164);
try { v146 = new v135(Int16Array, C58); } catch (e) {}
FuzzerInjectionPoint(165);
v146 ?? v146;
FuzzerInjectionPoint(166);
try { new Uint16Array(v55, v57, Int16Array); } catch (e) {}
FuzzerInjectionPoint(167);
-9007199254740990 + -9007199254740990;
FuzzerInjectionPoint(168);
try { Math.tan(67); } catch (e) {}
FuzzerInjectionPoint(169);
-0.0 >> -0.0;
FuzzerInjectionPoint(170);
try { new BigUint64Array(v106, v53, Int16Array); } catch (e) {}
FuzzerInjectionPoint(171);
BigUint64Array.g = BigUint64Array;
FuzzerInjectionPoint(172);
new BigUint64Array(128);
FuzzerInjectionPoint(173);
~4;
FuzzerInjectionPoint(174);
Int16Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(175);
const v162 = new Int16Array(4);
FuzzerInjectionPoint(176);
v162[1];
FuzzerInjectionPoint(177);
v162.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(178);
64 != 64;
FuzzerInjectionPoint(179);
new Float64Array(64);
FuzzerInjectionPoint(180);
Math.exp(-0.0);
FuzzerInjectionPoint(181);
!-0.0;