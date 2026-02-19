
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = -1.0;
FuzzerInjectionPoint(2);
class C3 {

    static [40429] = -102598269;

    n(a5, a6) {
FuzzerInjectionPoint(5);
        for (let v7 = 0; v7 < 32; v7++) {
FuzzerInjectionPoint(6);
            a5["p" + v7] = v7;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        super[a5] = this;
FuzzerInjectionPoint(9);
        return a6;
FuzzerInjectionPoint(10);
    }

    constructor(a11) {
FuzzerInjectionPoint(12);
        v2 |= v2;
FuzzerInjectionPoint(13);
        let v12;
FuzzerInjectionPoint(14);
        try { v12 = a11(); } catch (e) {}
FuzzerInjectionPoint(15);
        let v13;
FuzzerInjectionPoint(16);
        try { v13 = v12(v12, v12, -102598269, a11); } catch (e) {}
FuzzerInjectionPoint(17);
        function F14(a16, a17) {
FuzzerInjectionPoint(18);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
            try { this.propertyIsEnumerable(a17); } catch (e) {}
FuzzerInjectionPoint(20);
            a16 ?? a16;
FuzzerInjectionPoint(21);
            a17 ?? a17;
FuzzerInjectionPoint(22);
            this.f = v13;
FuzzerInjectionPoint(23);
            this.g = a16;
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        F14.prototype;
FuzzerInjectionPoint(26);
        const v22 = new F14(v13, v12);
FuzzerInjectionPoint(27);
        v22.g = v22;
FuzzerInjectionPoint(28);
        const v23 = new F14(v22, v13);
FuzzerInjectionPoint(29);
        v23.e = v23;
FuzzerInjectionPoint(30);
        new F14(v23, v12);
FuzzerInjectionPoint(31);
    }

}
FuzzerInjectionPoint(33);
C3[40429] = C3;
FuzzerInjectionPoint(34);
const v25 = new C3(-102598269);
FuzzerInjectionPoint(35);
const v26 = new C3(v25);
FuzzerInjectionPoint(36);
const v27 = new C3(v25);
FuzzerInjectionPoint(37);
const v28 = [6,4294967295,-65537,60961,-7,10,-1680202499,-4];
FuzzerInjectionPoint(38);
const v29 = [536870912,4294967295];
FuzzerInjectionPoint(39);
try { v29.concat(v25); } catch (e) {}
FuzzerInjectionPoint(40);
const v31 = [-1073741824,1000,268435439,-6,0];
FuzzerInjectionPoint(41);
const v32 = /(?<=a)/mudsgiy;
FuzzerInjectionPoint(42);
v32.global = v32;
FuzzerInjectionPoint(43);
const v33 = /(?<a>)/muds;
FuzzerInjectionPoint(44);
v33.dotAll;
FuzzerInjectionPoint(45);
let v35 = /(?:a?)+/mvg;
FuzzerInjectionPoint(46);
class C36 {

    constructor(a38, a39, a40, a41) {
FuzzerInjectionPoint(48);
        this.h = this;
FuzzerInjectionPoint(49);
        try { a39.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(50);
        try { a40(v31, v31, v31, v2); } catch (e) {}
FuzzerInjectionPoint(51);
        const v44 = [-59674,-9007199254740992,4294967297,-45640,-13,9];
FuzzerInjectionPoint(52);
        try { v44.reduceRight(40429); } catch (e) {}
FuzzerInjectionPoint(53);
        [1798610065,268435439,127,6,-12];
FuzzerInjectionPoint(54);
        [-8400812,268435439,-6,257,5466,-4294967297,512,3,1984629400];
FuzzerInjectionPoint(55);
        try { Math.expm1(a40); } catch (e) {}
FuzzerInjectionPoint(56);
        41135 >>> 41135;
FuzzerInjectionPoint(57);
        const v53 = ~v35;
FuzzerInjectionPoint(58);
        const v54 = v35++;
FuzzerInjectionPoint(59);
        v54 ^ v54;
FuzzerInjectionPoint(60);
        v35 | v54;
FuzzerInjectionPoint(61);
        const v57 = v53 & v54;
FuzzerInjectionPoint(62);
        v57 / v57;
FuzzerInjectionPoint(63);
    }

    static [v32];

    h = v32;

    static 1551291465;

}
FuzzerInjectionPoint(68);
try { C36(v28, v28, v28, v26); } catch (e) {}
FuzzerInjectionPoint(69);
const v60 = new C36(v26, v26, C36, v31);
FuzzerInjectionPoint(70);
const v61 = new C36(v27, v25, v60, v60);
FuzzerInjectionPoint(71);
v61.h;
FuzzerInjectionPoint(72);
new C36(v25, v26, v61, v61);
FuzzerInjectionPoint(73);
Array.name;
FuzzerInjectionPoint(74);
const v68 = Array(122);
FuzzerInjectionPoint(75);
const v69 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(76);
v69[1];
FuzzerInjectionPoint(77);
const v71 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(78);
try { v71.flatMap(v33); } catch (e) {}
FuzzerInjectionPoint(79);
const v73 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(80);
try { v73.every(v73); } catch (e) {}
FuzzerInjectionPoint(81);
function f76(a77, a78) {
FuzzerInjectionPoint(82);
    Object.defineProperty(a77, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(83);
    return { 3: v71, [v68]: v69, __proto__: v68, ...v73 };
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
const v80 = f76(v73);
FuzzerInjectionPoint(86);
v80.h = v80;
FuzzerInjectionPoint(87);
const v81 = f76(v68);
FuzzerInjectionPoint(88);
v81.g = v81;
FuzzerInjectionPoint(89);
new Uint8ClampedArray(3025);
FuzzerInjectionPoint(90);
-1e-15;
FuzzerInjectionPoint(91);
const v87 = (1e-15).constructor;
FuzzerInjectionPoint(92);
v87.NaN = v87;
FuzzerInjectionPoint(93);
try { v87(v87); } catch (e) {}
FuzzerInjectionPoint(94);
function f89() {
FuzzerInjectionPoint(95);
}
FuzzerInjectionPoint(96);
function F90(a92, a93, a94, a95) {
FuzzerInjectionPoint(97);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(98);
}
FuzzerInjectionPoint(99);
function f96() {
FuzzerInjectionPoint(100);
    return f96;
FuzzerInjectionPoint(101);
}
FuzzerInjectionPoint(102);
function* f97(a98, a99, a100, a101) {
FuzzerInjectionPoint(103);
    return a100;
FuzzerInjectionPoint(104);
}
FuzzerInjectionPoint(105);
class C102 {

    static n(a104, a105) {
FuzzerInjectionPoint(107);
    }

}
FuzzerInjectionPoint(109);
const v106 = [-12,-54485,-646522833,-2147483649,2129450216,10278,-4294967297];
FuzzerInjectionPoint(110);
const v107 = [-1742816516,-40008];
FuzzerInjectionPoint(111);
const v108 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(112);
const v109 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(118);
class C110 {

    constructor(a112, a113, a114) {
FuzzerInjectionPoint(120);
    }

}
FuzzerInjectionPoint(122);
try { C110.apply(122, v27); } catch (e) {}
FuzzerInjectionPoint(123);
const v116 = { d: v108, e: v107, ...v106 };
FuzzerInjectionPoint(124);
const v118 = Uint16Array[2];
FuzzerInjectionPoint(125);
const v119 = [-983.5358627331157,0.5495627215473591,-1000000.0,-0.5076567772789726,0.16127806890355467];
FuzzerInjectionPoint(126);
const v120 = /\11/msgiy;
FuzzerInjectionPoint(127);
with (v120) {
FuzzerInjectionPoint(128);
    source[2];
FuzzerInjectionPoint(129);
    v119 != source;
FuzzerInjectionPoint(130);
}
FuzzerInjectionPoint(131);
try { v118(); } catch (e) {}
FuzzerInjectionPoint(132);
new Int8Array(12);
FuzzerInjectionPoint(133);
const v129 = new Float64Array(4096);
FuzzerInjectionPoint(134);
try { v129.find(v120); } catch (e) {}
FuzzerInjectionPoint(135);
[-3.0,1.0,-199.14121431626938];
FuzzerInjectionPoint(136);
const v135 = [1.0,-1.3283687121713204e+308,1.6959275858780654,7.437581034289117,-2.2250738585072014e-308,1000000000.0,887.2301339828341,32.316434537852956];
FuzzerInjectionPoint(137);
v135[1] = v135;
FuzzerInjectionPoint(138);
[5.0,-1.3665175526696902e+307];
FuzzerInjectionPoint(139);
const v137 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(140);
v137[5] = v137;
FuzzerInjectionPoint(141);
const v139 = new Int8Array(v137);
FuzzerInjectionPoint(142);
v139[3] = v139;
FuzzerInjectionPoint(143);
let v140 = [Infinity,-6.625385000296753e+307,0.9821188464770548,5.34759434743547e+306,1.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(144);
v140 ^= [0.030136847760869667,1000000000000.0,-680.3290261761779];
FuzzerInjectionPoint(145);
function f145() {
FuzzerInjectionPoint(146);
    return "FlQ3y";
FuzzerInjectionPoint(147);
}
FuzzerInjectionPoint(148);
let v146 = 0;
FuzzerInjectionPoint(149);
do {
FuzzerInjectionPoint(150);
    v146++;
FuzzerInjectionPoint(151);
} while ((() => {
FuzzerInjectionPoint(152);
        const v149 = v146 < 5;
FuzzerInjectionPoint(153);
        const v150 = !v149;
FuzzerInjectionPoint(154);
        v150 || v150;
FuzzerInjectionPoint(155);
        return v149;
FuzzerInjectionPoint(156);
    })())
FuzzerInjectionPoint(157);
[1664];
FuzzerInjectionPoint(158);
[536870888,-27222,64,268435456,57005,-3,-2147483647,-4294967297,10];
FuzzerInjectionPoint(159);
[26919,0];
FuzzerInjectionPoint(160);
gc();