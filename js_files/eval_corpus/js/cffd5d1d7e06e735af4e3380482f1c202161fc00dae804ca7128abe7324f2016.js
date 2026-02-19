
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x03, 0x01, 0x04, 0x09, 0x06, 0x08, 0x01, 0x7E, 0x01,

    0x42, 0x80, 0x80, 0x7C, 0x0B, 0x07, 0x0D, 0x02, 0x03, 0x77,

    0x67, 0x30, 0x03, 0x00, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(9);
const v6 = new Uint16Array(257);
FuzzerInjectionPoint(10);
try { v6.find(Uint16Array); } catch (e) {}
FuzzerInjectionPoint(11);
257 >> 257;
FuzzerInjectionPoint(12);
let v11;
FuzzerInjectionPoint(13);
try { v11 = new Int16Array(257, v6, 257); } catch (e) {}
FuzzerInjectionPoint(14);
v11[87] = v11;
FuzzerInjectionPoint(15);
const v12 = v11[208];
FuzzerInjectionPoint(16);
v12 + v12;
FuzzerInjectionPoint(17);
new Int16Array(257);
FuzzerInjectionPoint(18);
const v16 = new WeakSet();
FuzzerInjectionPoint(19);
function f17(a18, a19) {
FuzzerInjectionPoint(20);
    const v20 = {

        f: WeakSet,

        e: v16,

        [a18]: a18,

        d: WeakSet,

        [v16]: a19,

        c: v16,

        h: a18,

        [a19]: v16,

        b: v16,

        g: a18,

        ...a19,

    };
FuzzerInjectionPoint(33);
    return v20;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f17.arguments = f17;
FuzzerInjectionPoint(36);
f17(f17(f17, v16), WeakSet).b;
FuzzerInjectionPoint(37);
const v26 = new Uint8Array(255);
FuzzerInjectionPoint(38);
v26[83];
FuzzerInjectionPoint(39);
v26.find(f17);
FuzzerInjectionPoint(40);
4096 - 4096;
FuzzerInjectionPoint(41);
const v32 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(42);
try { v32.findLastIndex(v32); } catch (e) {}
FuzzerInjectionPoint(43);
630907886 - 630907886;
FuzzerInjectionPoint(44);
-1094122550 >> -1094122550;
FuzzerInjectionPoint(45);
const v39 = /z(a\1)/ugi;
FuzzerInjectionPoint(46);
v39.d = v39;
FuzzerInjectionPoint(47);
/a\S/v;
FuzzerInjectionPoint(48);
const v41 = /a[^a]*/mdvy;
FuzzerInjectionPoint(49);
v41.b = v41;
FuzzerInjectionPoint(50);
function F42() {
FuzzerInjectionPoint(51);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(52);
    const v44 = this?.constructor;
FuzzerInjectionPoint(53);
    try { new v44(); } catch (e) {}
FuzzerInjectionPoint(54);
    this.e = -11852;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
try { new F42(); } catch (e) {}
FuzzerInjectionPoint(57);
const v48 = new Uint16Array();
FuzzerInjectionPoint(58);
const v49 = new F42();
FuzzerInjectionPoint(59);
v49.b = v49;
FuzzerInjectionPoint(60);
const t66 = "toString";
FuzzerInjectionPoint(61);
t66[1] = "toString";
FuzzerInjectionPoint(62);
const t68 = "-8";
FuzzerInjectionPoint(63);
t68[1] = "-8";
FuzzerInjectionPoint(64);
class C53 {

    #e;

    static #c;

    get c() {
FuzzerInjectionPoint(68);
        this != this;
FuzzerInjectionPoint(69);
        new Uint16Array(10);
FuzzerInjectionPoint(70);
        new Uint32Array(128);
FuzzerInjectionPoint(71);
        new BigUint64Array(16);
FuzzerInjectionPoint(72);
        return "d";
FuzzerInjectionPoint(73);
    }

}
FuzzerInjectionPoint(75);
new C53();
FuzzerInjectionPoint(76);
const v66 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(77);
const v67 = /9a+b/mudy;
FuzzerInjectionPoint(78);
v67.dotAll = v67;
FuzzerInjectionPoint(79);
/Ka\Bb/udiy;
FuzzerInjectionPoint(80);
128n / 128n;
FuzzerInjectionPoint(81);
-536870912n << -536870912n;
FuzzerInjectionPoint(82);
class C76 {

}
FuzzerInjectionPoint(84);
const v77 = new C76();
FuzzerInjectionPoint(85);
for (let v78 = 0; v78 < 32; v78++) {
FuzzerInjectionPoint(86);
    v77["p" + v78] = v78;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
const v81 = v48.__proto__;
FuzzerInjectionPoint(89);
const t95 = /()7/dvsgi;
FuzzerInjectionPoint(90);
t95[268435439] ??= -2028408876;
FuzzerInjectionPoint(91);
function F84(a86, a87) {
FuzzerInjectionPoint(92);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(93);
    this.f = a86;
FuzzerInjectionPoint(94);
    this.g = a86;
FuzzerInjectionPoint(95);
}
FuzzerInjectionPoint(96);
const v88 = v81?.constructor;
FuzzerInjectionPoint(97);
try { new v88(); } catch (e) {}
FuzzerInjectionPoint(98);
for (let i99 = (() => {
FuzzerInjectionPoint(99);
        [2.2250738585072014e-308,[-65359,4,65535,7]];
FuzzerInjectionPoint(100);
        ("object")[Symbol.toPrimitive];
FuzzerInjectionPoint(101);
        -4096;
FuzzerInjectionPoint(102);
        return 0;
FuzzerInjectionPoint(103);
    })();

    (() => {
FuzzerInjectionPoint(105);
        Math.cos(-8.667501055480269);
FuzzerInjectionPoint(106);
        const t0 = [[]];
FuzzerInjectionPoint(107);
        t0[10] = [-26408];
FuzzerInjectionPoint(108);
        return i99 < 9;
FuzzerInjectionPoint(109);
    })();

    i99++) {
FuzzerInjectionPoint(111);
    v66.multiline;
FuzzerInjectionPoint(112);
    try { v81(i99); } catch (e) {}
FuzzerInjectionPoint(113);
    const t119 = "toString";
FuzzerInjectionPoint(114);
    t119.length = i99;
FuzzerInjectionPoint(115);
}