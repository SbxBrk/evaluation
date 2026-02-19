
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
7 + 7;
FuzzerInjectionPoint(4);
class C5 extends f0 {

    static 10 = 7;

    toString(a7, a8) {
FuzzerInjectionPoint(7);
        const v9 = this?.constructor;
FuzzerInjectionPoint(8);
        let v10;
FuzzerInjectionPoint(9);
        try { v10 = new v9(); } catch (e) {}
FuzzerInjectionPoint(10);
        function f11(a12) {
FuzzerInjectionPoint(11);
            return a12;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        class C13 extends f11 {

            static [a8];

        }
FuzzerInjectionPoint(16);
        let v14 = WebAssembly.JSTag;
FuzzerInjectionPoint(17);
        let v15 = new WebAssembly.Tag({parameters: ["f32", "i64", "i64", "i32", "f64", "i64", "i32", "i32"]});
FuzzerInjectionPoint(18);
        const v48 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x14,

            0x03, 0x60, 0x00, 0x00, 0x60, 0x01, 0x7D, 0x00, 0x60, 0x09,

            0x7F, 0x7F, 0x7C, 0x7F, 0x7D, 0x7D, 0x7F, 0x7C, 0x7C, 0x00,

            0x03, 0x02, 0x01, 0x02, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x0D, 0x05, 0x02, 0x00, 0x00, 0x00, 0x01, 0x06, 0x06, 0x01,

            0x7E, 0x00, 0x42, 0x7E, 0x0B, 0x07, 0x0C, 0x02, 0x02, 0x77,

            0x30, 0x00, 0x00, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09,

            0x01, 0x00, 0x0A, 0xA4, 0x01, 0x01, 0xA1, 0x01, 0x11, 0x01,

            0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x01, 0x7D, 0x01,

            0x7D, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7C, 0x01, 0x7E, 0x01,

            0x7E, 0x01, 0x7E, 0x01, 0x7F, 0x01, 0x7F, 0x01, 0x7F, 0x01,

            0x7F, 0x01, 0x7E, 0x43, 0x4D, 0xE9, 0xDF, 0x3E, 0x21, 0x09,

            0x43, 0x4C, 0xF8, 0xA3, 0x47, 0x21, 0x0A, 0x43, 0x10, 0xC8,

            0x39, 0xC0, 0x21, 0x0B, 0x43, 0x70, 0x4F, 0xB2, 0x46, 0x21,

            0x0C, 0x43, 0x55, 0xE7, 0x6C, 0x3F, 0x21, 0x0D, 0x43, 0x00,

            0x00, 0x80, 0xFF, 0x21, 0x0E, 0x44, 0xFA, 0xAB, 0x81, 0x72,

            0xB5, 0x86, 0x2C, 0x41, 0x21, 0x0F, 0x44, 0xEE, 0x67, 0x96,

            0x28, 0xC6, 0x06, 0x89, 0xC0, 0x21, 0x10, 0x44, 0x10, 0x47,

            0xA1, 0x06, 0xDD, 0xFE, 0xC7, 0x3F, 0x21, 0x11, 0x42, 0x03,

            0x21, 0x12, 0x42, 0xFF, 0xFF, 0xFF, 0xFF, 0x0F, 0x21, 0x13,

            0x42, 0x79, 0x21, 0x14, 0x41, 0xD5, 0xA0, 0xBC, 0xB7, 0x7A,

            0x21, 0x15, 0x41, 0xB8, 0xFB, 0x02, 0x21, 0x16, 0x41, 0x80,

            0x78, 0x21, 0x17, 0x06, 0x00, 0x20, 0x00, 0xC1, 0x21, 0x18,

            0x19, 0x20, 0x0F, 0xFC, 0x06, 0x21, 0x19, 0x0B, 0x0B,

        ])));
FuzzerInjectionPoint(44);
        const v49 = v48.exports;
FuzzerInjectionPoint(45);
        v49.w0(v49, v49, v49, v14, v10, v49, C13, 7, v49);
FuzzerInjectionPoint(46);
        C13.prototype = C13;
FuzzerInjectionPoint(47);
        return a8;
FuzzerInjectionPoint(48);
    }

}
FuzzerInjectionPoint(50);
C5[10] = C5;
FuzzerInjectionPoint(51);
C5.h = C5;
FuzzerInjectionPoint(52);
const v51 = new C5();
FuzzerInjectionPoint(53);
try { v51.toString(v51, C5); } catch (e) {}
FuzzerInjectionPoint(54);
const v53 = new C5();
FuzzerInjectionPoint(55);
const v54 = v53?.constructor;
FuzzerInjectionPoint(56);
let v55;
FuzzerInjectionPoint(57);
try { v55 = new v54(); } catch (e) {}
FuzzerInjectionPoint(58);
const v56 = v55?.constructor;
FuzzerInjectionPoint(59);
try { new v56(); } catch (e) {}
FuzzerInjectionPoint(60);
const v58 = new C5();
FuzzerInjectionPoint(61);
const v59 = [v53,f0];
FuzzerInjectionPoint(62);
let v60;
FuzzerInjectionPoint(63);
try { v60 = v59.with(v51, -9007199254740992); } catch (e) {}
FuzzerInjectionPoint(64);
try { v60.toReversed(); } catch (e) {}
FuzzerInjectionPoint(65);
const v62 = [v53,v58];
FuzzerInjectionPoint(66);
[v51,v58,v62,v53,v62];
FuzzerInjectionPoint(67);
-903579474n ^ -903579474n;
FuzzerInjectionPoint(68);
-903579474n / -903579474n;
FuzzerInjectionPoint(69);
/[^(?:a?)+]/usi;
FuzzerInjectionPoint(70);
[-903579474n,2,-903579474n];
FuzzerInjectionPoint(71);
[[-903579474n,-4294967296]];
FuzzerInjectionPoint(72);
const v74 = [];
FuzzerInjectionPoint(73);
try { v74.findLast(-256n); } catch (e) {}
FuzzerInjectionPoint(74);
-353980.3709317227 >> -353980.3709317227;
FuzzerInjectionPoint(75);
function F79() {
FuzzerInjectionPoint(76);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(77);
    try {
FuzzerInjectionPoint(78);
        BigUint64Array();
FuzzerInjectionPoint(79);
    } catch(e83) {
FuzzerInjectionPoint(80);
        e83.stack;
FuzzerInjectionPoint(81);
    }
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
class C85 extends F79 {

    static get c() {
FuzzerInjectionPoint(85);
    }

    static c = 536870889;

}
FuzzerInjectionPoint(88);
new C85();
FuzzerInjectionPoint(89);
const v88 = -353980.3709317227 + -353980.3709317227;
FuzzerInjectionPoint(90);
v88 - v88;
FuzzerInjectionPoint(91);
function f91() {
FuzzerInjectionPoint(92);
}
FuzzerInjectionPoint(93);
class C92 {

}
FuzzerInjectionPoint(95);
try { C92.bind(Infinity); } catch (e) {}
FuzzerInjectionPoint(96);
try {
FuzzerInjectionPoint(97);
    const v94 = f91();
FuzzerInjectionPoint(98);
    v94 ?? v94;
FuzzerInjectionPoint(99);
} catch(e96) {
FuzzerInjectionPoint(100);
}
FuzzerInjectionPoint(101);
gc.caller = gc;
FuzzerInjectionPoint(102);
const v98 = gc();
FuzzerInjectionPoint(103);
v98 ?? v98;
FuzzerInjectionPoint(104);
[22786,47082,628668877,-4096,-1626751508,8,65536,64,1];
FuzzerInjectionPoint(105);
let v101 = 128;
FuzzerInjectionPoint(106);
v101++;
FuzzerInjectionPoint(107);
const v104 = new BigInt64Array(v101);
FuzzerInjectionPoint(108);
v104.g = v104;
FuzzerInjectionPoint(109);
const v105 = v104[7];
FuzzerInjectionPoint(110);
v105 & v105;