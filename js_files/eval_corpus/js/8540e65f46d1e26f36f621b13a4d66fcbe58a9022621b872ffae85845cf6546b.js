
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [1000000000.0,1.8482779033006036,1.8482779033006036,2.220446049250313e-16];
FuzzerInjectionPoint(2);
const v4 = [v3,v3,1000000000.0,v3,1.8482779033006036];
FuzzerInjectionPoint(3);
const v5 = [v3,v3];
FuzzerInjectionPoint(4);
class C6 {

    constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
        const v12 = this?.__defineGetter__;
FuzzerInjectionPoint(7);
        try { new v12(C6, a9); } catch (e) {}
FuzzerInjectionPoint(8);
        a8 >>> a8;
FuzzerInjectionPoint(9);
        a9 - a9;
FuzzerInjectionPoint(10);
        try { a10.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(11);
        a11 + a11;
FuzzerInjectionPoint(12);
        const v18 = [v4,this,a9,this];
FuzzerInjectionPoint(13);
        const v19 = [a8,a11,v18,a10];
FuzzerInjectionPoint(14);
        [v19,v19,v19,2.220446049250313e-16,v19];
FuzzerInjectionPoint(15);
        try { Math.tan(v18); } catch (e) {}
FuzzerInjectionPoint(16);
        const v26 = 2009022539 | 0.5170801440173741;
FuzzerInjectionPoint(17);
        Math.hypot(0.5170801440173741);
FuzzerInjectionPoint(18);
        Math.abs(1.8482779033006036);
FuzzerInjectionPoint(19);
        Math.ceil(2009022539);
FuzzerInjectionPoint(20);
        let v30 = ~v26;
FuzzerInjectionPoint(21);
        v30--;
FuzzerInjectionPoint(22);
        const v32 = Math.sin(v30);
FuzzerInjectionPoint(23);
        v32 > v32;
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
try { C6.toString(); } catch (e) {}
FuzzerInjectionPoint(27);
const v35 = new C6(2.220446049250313e-16, 1.8482779033006036, v5, 1000000000.0);
FuzzerInjectionPoint(28);
new C6(1000000000.0, 1.8482779033006036, v4, 1000000000.0);
FuzzerInjectionPoint(29);
const v37 = new C6(1000000000.0, 1000000000.0, v5, 2.220446049250313e-16);
FuzzerInjectionPoint(30);
v37.length = v37;
FuzzerInjectionPoint(31);
function f38(a39, a40) {
FuzzerInjectionPoint(32);
    const v52 = {

        15: v37,

        h: a40,

        toString(a42, a43, a44, a45) {
FuzzerInjectionPoint(36);
            a = 2.220446049250313e-16;
FuzzerInjectionPoint(37);
            a43 !== 1.8482779033006036;
FuzzerInjectionPoint(38);
            new Proxy(a43, {});
FuzzerInjectionPoint(39);
            return a43;
FuzzerInjectionPoint(40);
        },

    };
FuzzerInjectionPoint(42);
    v52[15];
FuzzerInjectionPoint(43);
    return v52;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
const v54 = f38(v35, v3);
FuzzerInjectionPoint(46);
v54.g = v54;
FuzzerInjectionPoint(47);
f38(v4, v54);
FuzzerInjectionPoint(48);
f38(v54, 1.8482779033006036);
FuzzerInjectionPoint(49);
const v57 = [-536870912];
FuzzerInjectionPoint(50);
try { v57.concat(v5); } catch (e) {}
FuzzerInjectionPoint(51);
const v59 = [-299419230,536870889,1428522247,2147483648,-5393,536870888,-536870912,57221,536870912];
FuzzerInjectionPoint(52);
try { v59.lastIndexOf(v4); } catch (e) {}
FuzzerInjectionPoint(53);
const v62 = [-65537,3,536870888,-9856,4,1735790511,-3,3];
FuzzerInjectionPoint(54);
[Infinity,Infinity];
FuzzerInjectionPoint(55);
[2,-1537836501,1000,15,-216891331,14,6,-65536,8];
FuzzerInjectionPoint(56);
[9007199254740990,-1558912774,-39889];
FuzzerInjectionPoint(57);
Uint16Array.g = Uint16Array;
FuzzerInjectionPoint(58);
function F70() {
FuzzerInjectionPoint(59);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(60);
    8 + 8;
FuzzerInjectionPoint(61);
    this.e = 8;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
const v74 = new F70();
FuzzerInjectionPoint(64);
function F75(a77) {
FuzzerInjectionPoint(65);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(66);
    a77.c = a77;
FuzzerInjectionPoint(67);
    this.g = this;
FuzzerInjectionPoint(68);
    a77[65536] = Uint16Array;
FuzzerInjectionPoint(69);
    this.b = v74;
FuzzerInjectionPoint(70);
    this.f = a77;
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
try { new F75(v54); } catch (e) {}
FuzzerInjectionPoint(73);
const v79 = new F75(F75);
FuzzerInjectionPoint(74);
class C80 {

}
FuzzerInjectionPoint(76);
function f83(a84, a85, a86) {
FuzzerInjectionPoint(77);
    a84 ?? a84;
FuzzerInjectionPoint(78);
    const v88 = { __proto__: a85, f: 9007199254740991, [536870888]: 1.5554632819502635e+308 };
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
try { f83(v62, v79, C80); } catch (e) {}
FuzzerInjectionPoint(81);
function f90() {
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
class C91 extends f90 {

}
FuzzerInjectionPoint(85);
C91.d = C91;
FuzzerInjectionPoint(86);
const v92 = new C91();
FuzzerInjectionPoint(87);
const v93 = v92?.constructor;
FuzzerInjectionPoint(88);
try { new v93(); } catch (e) {}
FuzzerInjectionPoint(89);
const v95 = v92.constructor;
FuzzerInjectionPoint(90);
v95.prototype = v95;
FuzzerInjectionPoint(91);
f83();
FuzzerInjectionPoint(92);
const v98 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(93);
Int32Array.BYTES_PER_ELEMENT = Int32Array;
FuzzerInjectionPoint(94);
const v103 = new Int32Array(1);
FuzzerInjectionPoint(95);
const v104 = v103[0];
FuzzerInjectionPoint(96);
v104 + v104;
FuzzerInjectionPoint(97);
const v106 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(103);
v106.a = v106;
FuzzerInjectionPoint(104);
let v107;
FuzzerInjectionPoint(105);
try { v107 = new BigInt64Array(v98); } catch (e) {}
FuzzerInjectionPoint(106);
const v108 = [];
FuzzerInjectionPoint(107);
try { v108.flatMap(C91); } catch (e) {}
FuzzerInjectionPoint(108);
"function" == "function";
FuzzerInjectionPoint(109);
const v112 = { 1: "function" };
FuzzerInjectionPoint(110);
for (let v113 = 0; v113 < 100; v113++) {
FuzzerInjectionPoint(111);
    function f114() {
FuzzerInjectionPoint(112);
        const v115 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(113);
        for (let v116 = 0; v116 < 5; v116++) {
FuzzerInjectionPoint(114);
            const v117 = v115 ^ v115;
FuzzerInjectionPoint(115);
            v117 - v117;
FuzzerInjectionPoint(116);
        }
FuzzerInjectionPoint(117);
        return v115;
FuzzerInjectionPoint(118);
    }
FuzzerInjectionPoint(119);
    const v119 = f114();
FuzzerInjectionPoint(120);
    try { v119.at(v4); } catch (e) {}
FuzzerInjectionPoint(121);
    let v121 = undefined;
FuzzerInjectionPoint(122);
    const v124 = {

        a: v107,

        [v108]: 3.0,

        4147777986: C91,

        ...C80,

        __proto__: v108,

        valueOf() {
FuzzerInjectionPoint(129);
            const v123 = {};
FuzzerInjectionPoint(130);
        },

    };
FuzzerInjectionPoint(132);
    v121 = v124;
FuzzerInjectionPoint(133);
    function f125() {
FuzzerInjectionPoint(134);
        const v126 = [11,-46062,11,8402];
FuzzerInjectionPoint(135);
        for (let v127 = 0; v127 < 5; v127++) {
FuzzerInjectionPoint(136);
            v126[v127];
FuzzerInjectionPoint(137);
        }
FuzzerInjectionPoint(138);
    }
FuzzerInjectionPoint(139);
    f125();
FuzzerInjectionPoint(140);
}