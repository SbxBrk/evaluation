
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return -15;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try { f3(); } catch (e) {}
FuzzerInjectionPoint(5);
function F8(a10, a11, a12) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    ~a10;
FuzzerInjectionPoint(8);
    a11 >>> a11;
FuzzerInjectionPoint(9);
    a12 - a12;
FuzzerInjectionPoint(10);
    this.g = -1659294959;
FuzzerInjectionPoint(11);
    this.f = -1659294959;
FuzzerInjectionPoint(12);
    this.b = f3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = new F8(-1659294959, -2147483649, -1659294959);
FuzzerInjectionPoint(15);
const v17 = new F8(-1659294959, 4096, 4096);
FuzzerInjectionPoint(16);
new Float32Array();
FuzzerInjectionPoint(17);
function F20() {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v22 = F20?.constructor;
FuzzerInjectionPoint(21);
try { new v22(v16); } catch (e) {}
FuzzerInjectionPoint(22);
const v24 = [536870912,4096,-65536,518643450];
FuzzerInjectionPoint(23);
const v25 = [0,-1700179042,7,-14,-65537];
FuzzerInjectionPoint(24);
v25[0] = v25;
FuzzerInjectionPoint(25);
function F27(a29, a30) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
F27.name;
FuzzerInjectionPoint(29);
class C33 {

}
FuzzerInjectionPoint(31);
const v34 = new C33();
FuzzerInjectionPoint(32);
try { v34.toString(); } catch (e) {}
FuzzerInjectionPoint(33);
function f36(a37, a38) {
FuzzerInjectionPoint(34);
    a37.prototype = a37;
FuzzerInjectionPoint(35);
    a37[16] = a37;
FuzzerInjectionPoint(36);
    F27 ?? F27;
FuzzerInjectionPoint(37);
    const v42 = new Uint8ClampedArray(2);
FuzzerInjectionPoint(38);
    const v44 = new Float32Array();
FuzzerInjectionPoint(39);
    a37[16] = a37;
FuzzerInjectionPoint(40);
    const v65 = {

        a: a38,

        c: v44,

        h: v25,

        set h(a46) {
FuzzerInjectionPoint(45);
        },

        ...v44,

        f: a37,

        [2](a48) {
FuzzerInjectionPoint(49);
        },

        set d(a50) {
FuzzerInjectionPoint(51);
        },

        set e(a52) {
FuzzerInjectionPoint(53);
            super[F27] = a37;
FuzzerInjectionPoint(54);
        },

        h: -999583.6677010162,

        [2](a54, a55, a56) {
FuzzerInjectionPoint(57);
        },

        arguments: v24,

        d: 2,

        h: 4.0,

        [a37]: v34,

        [v42](a58, a59, a60) {
FuzzerInjectionPoint(63);
        },

        m(a62, a63) {
FuzzerInjectionPoint(65);
        },

    };
FuzzerInjectionPoint(67);
    return v65;
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
f36(F20, F20);
FuzzerInjectionPoint(70);
f36[1] = f36;
FuzzerInjectionPoint(71);
const v67 = f36(v34);
FuzzerInjectionPoint(72);
class C68 {

    constructor(a70, a71) {
FuzzerInjectionPoint(74);
        a71 ?? a71;
FuzzerInjectionPoint(75);
        this.__defineSetter__;
FuzzerInjectionPoint(76);
        f36(this, f36);
FuzzerInjectionPoint(77);
        const v75 = this.f;
FuzzerInjectionPoint(78);
        v75 ?? v75;
FuzzerInjectionPoint(79);
        %OptimizeFunctionOnNextCall(f36);
FuzzerInjectionPoint(80);
        f36(this);
FuzzerInjectionPoint(81);
    }

    e = f36;

}
FuzzerInjectionPoint(84);
C68.name;
FuzzerInjectionPoint(85);
try { C68.propertyIsEnumerable(v67); } catch (e) {}
FuzzerInjectionPoint(86);
const v80 = new C68();
FuzzerInjectionPoint(87);
v80[16] = v80;
FuzzerInjectionPoint(88);
const v81 = new F8(-1659294959, -1659294959, -1659294959);
FuzzerInjectionPoint(89);
function f82(a83, a84, a85, a86) {
FuzzerInjectionPoint(90);
    -a84;
FuzzerInjectionPoint(91);
    const v96 = {

        o(a89, a90) {
FuzzerInjectionPoint(93);
            const v91 = `
FuzzerInjectionPoint(94);
                try {
FuzzerInjectionPoint(95);
                    v81.p(a86, a85);
FuzzerInjectionPoint(96);
                } catch(e93) {
FuzzerInjectionPoint(97);
                }
FuzzerInjectionPoint(98);
            `;
FuzzerInjectionPoint(99);
            eval(v91);
FuzzerInjectionPoint(100);
            return a86;
FuzzerInjectionPoint(101);
        },

        a: F8,

        b: a85,

        __proto__: a83,

    };
FuzzerInjectionPoint(106);
    try { v96.apply(v17, v17); } catch (e) {}
FuzzerInjectionPoint(107);
    return v96;
FuzzerInjectionPoint(108);
}
FuzzerInjectionPoint(109);
f82(f82(f82(F8, -15, v17, v16), -15, v16, v16), 13, v17, v81);
FuzzerInjectionPoint(110);
Symbol.e = Symbol;
FuzzerInjectionPoint(111);
Date[Symbol.toPrimitive] = Date;
FuzzerInjectionPoint(112);
const v104 = new Date();
FuzzerInjectionPoint(113);
try { v104.toString(); } catch (e) {}
FuzzerInjectionPoint(114);
class C106 {

    static {
FuzzerInjectionPoint(116);
    }

    [v104] = Date;

}
FuzzerInjectionPoint(119);
function f108() {
FuzzerInjectionPoint(120);
}
FuzzerInjectionPoint(121);
([f108,f108,f108])?.concat;
FuzzerInjectionPoint(122);
function f111() {
FuzzerInjectionPoint(123);
}
FuzzerInjectionPoint(124);
const v115 = new BigUint64Array(128);
FuzzerInjectionPoint(125);
try { v115.join(4.0); } catch (e) {}
FuzzerInjectionPoint(126);
class C119 extends Date {

}
FuzzerInjectionPoint(128);
function f120() {
FuzzerInjectionPoint(129);
}
FuzzerInjectionPoint(130);
BigUint64Array.e = BigUint64Array;
FuzzerInjectionPoint(131);
const v124 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(137);
class C125 {

}
FuzzerInjectionPoint(139);
const v126 = C125.__proto__;
FuzzerInjectionPoint(140);
Object.defineProperty(v126, "d", { value: Array });
FuzzerInjectionPoint(141);
v126();
FuzzerInjectionPoint(142);
const v131 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(143);
v131.flavor = Array;
FuzzerInjectionPoint(144);
gc(v131);