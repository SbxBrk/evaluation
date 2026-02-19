
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [1062285842,-2,1359610136,-9007199254740991];
FuzzerInjectionPoint(2);
[-268435456,-10,536870889,-15,1024,-10,403095499,925932831,536870889,-4294967295];
FuzzerInjectionPoint(3);
const v5 = [7,0,-2147483648,13,268435456,4096,268435441,14,-395155234,-9];
FuzzerInjectionPoint(4);
try { v5.lastIndexOf(-757213.0363304992); } catch (e) {}
FuzzerInjectionPoint(5);
class C7 {

    7;

    n(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
        super.d;
FuzzerInjectionPoint(9);
        v3.length = a12;
FuzzerInjectionPoint(10);
        let v14 = new WebAssembly.Tag({parameters: ["i64", "i32", "i32", "i64", "i64", "i64", "f64"]});
FuzzerInjectionPoint(11);
        a9.c = v14;
FuzzerInjectionPoint(12);
        return this;
FuzzerInjectionPoint(13);
    }

    9;

    static b;

}
FuzzerInjectionPoint(17);
new C7();
FuzzerInjectionPoint(18);
new C7();
FuzzerInjectionPoint(19);
new C7();
FuzzerInjectionPoint(20);
let v18 = 8;
FuzzerInjectionPoint(21);
v18++;
FuzzerInjectionPoint(22);
Int16Array.BYTES_PER_ELEMENT = Int16Array;
FuzzerInjectionPoint(23);
new Int16Array(v18);
FuzzerInjectionPoint(24);
5 >> 5;
FuzzerInjectionPoint(25);
BigUint64Array.BYTES_PER_ELEMENT = BigUint64Array;
FuzzerInjectionPoint(26);
BigUint64Array.g = v18;
FuzzerInjectionPoint(27);
const v25 = new BigUint64Array(5);
FuzzerInjectionPoint(28);
function f26(a27, a28) {
FuzzerInjectionPoint(29);
    a27 ?? a27;
FuzzerInjectionPoint(30);
    a28 ?? a28;
FuzzerInjectionPoint(31);
    let v31 = new WebAssembly.Global({ value: "i32", mutable: false }, -2038620981);
FuzzerInjectionPoint(32);
    try { v31.propertyIsEnumerable(Int16Array); } catch (e) {}
FuzzerInjectionPoint(33);
    const v33 = v31.valueOf(v31, v31);
FuzzerInjectionPoint(34);
    v33 + v33;
FuzzerInjectionPoint(35);
    return a28;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
v25.valueOf = f26;
FuzzerInjectionPoint(38);
-v25[4];
FuzzerInjectionPoint(39);
~67;
FuzzerInjectionPoint(40);
const v40 = new Uint8ClampedArray(67);
FuzzerInjectionPoint(41);
let v41;
FuzzerInjectionPoint(42);
try { v41 = v40.find(v25); } catch (e) {}
FuzzerInjectionPoint(43);
v41 ?? v41;
FuzzerInjectionPoint(44);
const v43 = [v25,Uint8ClampedArray,v18];
FuzzerInjectionPoint(45);
v43.toString = f26;
FuzzerInjectionPoint(46);
v43[2] = v43;
FuzzerInjectionPoint(47);
let v44;
FuzzerInjectionPoint(48);
try { v44 = Int16Array.toReversed(); } catch (e) {}
FuzzerInjectionPoint(49);
v44 ?? v44;
FuzzerInjectionPoint(50);
const v46 = [Int16Array,BigUint64Array,BigUint64Array];
FuzzerInjectionPoint(51);
class C47 {

    static f;

    static #o(a49, a50) {
FuzzerInjectionPoint(54);
        let v51 = -4294967296;
FuzzerInjectionPoint(55);
        v46 && --v51;
FuzzerInjectionPoint(56);
        !v51;
FuzzerInjectionPoint(57);
        return Int16Array;
FuzzerInjectionPoint(58);
    }

    static #g;

    static b;

    static c;

    static #h = v46;

}
FuzzerInjectionPoint(64);
function f55(a56, a57) {
FuzzerInjectionPoint(65);
    a56 | a56;
FuzzerInjectionPoint(66);
    const v67 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x16,

        0x03, 0x60, 0x0A, 0x7D, 0x7C, 0x7E, 0x7F, 0x7D, 0x7C, 0x7E,

        0x7F, 0x7C, 0x7E, 0x00, 0x60, 0x02, 0x7F, 0x7E, 0x00, 0x60,

        0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x07, 0x02, 0x70, 0x00,

        0x0A, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x0D, 0x09, 0x04,

        0x00, 0x00, 0x00, 0x01, 0x00, 0x02, 0x00, 0x02, 0x06, 0x0B,

        0x02, 0x7F, 0x01, 0x41, 0x08, 0x0B, 0x7F, 0x01, 0x41, 0x08,

        0x0B, 0x07, 0x19, 0x04, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00,

        0x03, 0x77, 0x67, 0x31, 0x03, 0x01, 0x03, 0x77, 0x74, 0x30,

        0x01, 0x00, 0x03, 0x77, 0x74, 0x31, 0x01, 0x01, 0x09, 0x01,

        0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(79);
    try { v67.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(80);
    return Int16Array;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
C47.constructor = f55;
FuzzerInjectionPoint(83);
const v69 = C47?.constructor;
FuzzerInjectionPoint(84);
v69.e = v69;
FuzzerInjectionPoint(85);
try { new v69(v18); } catch (e) {}
FuzzerInjectionPoint(86);
C47.prototype = C47;
FuzzerInjectionPoint(87);
const v71 = new C47();
FuzzerInjectionPoint(88);
const v72 = v71?.constructor;
FuzzerInjectionPoint(89);
try { new v72(); } catch (e) {}
FuzzerInjectionPoint(90);
const v74 = new C47();
FuzzerInjectionPoint(91);
const v75 = v74?.constructor;
FuzzerInjectionPoint(92);
try { new v75(); } catch (e) {}
FuzzerInjectionPoint(93);
v74.constructor = f55;
FuzzerInjectionPoint(94);
const v77 = v74?.constructor;
FuzzerInjectionPoint(95);
let v78;
FuzzerInjectionPoint(96);
try { v78 = new v77(); } catch (e) {}
FuzzerInjectionPoint(97);
try { new v78(v78, v78, v5); } catch (e) {}
FuzzerInjectionPoint(98);
let v80;
FuzzerInjectionPoint(99);
try { v80 = v74.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(100);
const v81 = new C47();
FuzzerInjectionPoint(101);
try { v81.constructor(); } catch (e) {}
FuzzerInjectionPoint(102);
const v83 = v81?.constructor;
FuzzerInjectionPoint(103);
let v84;
FuzzerInjectionPoint(104);
try { v84 = new v83(); } catch (e) {}
FuzzerInjectionPoint(105);
const v85 = v84?.constructor;
FuzzerInjectionPoint(106);
try { new v85(); } catch (e) {}
FuzzerInjectionPoint(107);
const v87 = v81?.__defineGetter__;
FuzzerInjectionPoint(108);
try { new v87(67, f55); } catch (e) {}
FuzzerInjectionPoint(109);
v87.toString = f55;
FuzzerInjectionPoint(110);
const v89 = v87?.constructor;
FuzzerInjectionPoint(111);
try { new v89(v87); } catch (e) {}
FuzzerInjectionPoint(112);
let v91;
FuzzerInjectionPoint(113);
try { v91 = new v87(Int16Array, C47); } catch (e) {}
FuzzerInjectionPoint(114);
v91 ?? v91;
FuzzerInjectionPoint(115);
const v93 = v91 ?? v91;
FuzzerInjectionPoint(116);
v93 ?? v93;
FuzzerInjectionPoint(117);
try { new Uint16Array(v43, v46, Int16Array); } catch (e) {}
FuzzerInjectionPoint(118);
-9007199254740990 >>> -9007199254740990;
FuzzerInjectionPoint(119);
~(-9007199254740990 + -9007199254740990);
FuzzerInjectionPoint(120);
try { Math.expm1(v93); } catch (e) {}
FuzzerInjectionPoint(121);
let v103;
FuzzerInjectionPoint(122);
try { v103 = Math.tan(67); } catch (e) {}
FuzzerInjectionPoint(123);
v103 >>> v103;
FuzzerInjectionPoint(124);
-0.0 >> -0.0;
FuzzerInjectionPoint(125);
try { new BigUint64Array(v80, v40, Int16Array); } catch (e) {}
FuzzerInjectionPoint(126);
BigUint64Array.g = BigUint64Array;
FuzzerInjectionPoint(127);
const v109 = new BigUint64Array(128);
FuzzerInjectionPoint(128);
try { v109.toSorted(C47); } catch (e) {}
FuzzerInjectionPoint(129);
~4;
FuzzerInjectionPoint(130);
Int16Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(131);
const v114 = new Int16Array(4);
FuzzerInjectionPoint(132);
v114[1];
FuzzerInjectionPoint(133);
v114.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(134);
64 != 64;
FuzzerInjectionPoint(135);
new Float64Array(64);
FuzzerInjectionPoint(136);
Math.exp(-0.0);
FuzzerInjectionPoint(137);
!-0.0;