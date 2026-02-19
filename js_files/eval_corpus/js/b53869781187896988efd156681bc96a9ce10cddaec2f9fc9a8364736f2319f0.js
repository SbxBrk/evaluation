
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    a5 & a5;
FuzzerInjectionPoint(3);
    a4 + a4;
FuzzerInjectionPoint(4);
    const v11 = {

        4: 2,

        h: -12391,

        e: a4,

        set d(a9) {
FuzzerInjectionPoint(9);
            this.toString = a9;
FuzzerInjectionPoint(10);
            /d\u003zla{1,2}?/di;
FuzzerInjectionPoint(11);
        },

        c: a4,

        a: a4,

    };
FuzzerInjectionPoint(15);
    return v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v12 = f3(-10184);
FuzzerInjectionPoint(18);
v12[4];
FuzzerInjectionPoint(19);
const v14 = f3(-10184);
FuzzerInjectionPoint(20);
v14.c = v14;
FuzzerInjectionPoint(21);
const v15 = f3(2);
FuzzerInjectionPoint(22);
v15[4];
FuzzerInjectionPoint(23);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(24);
    -a19;
FuzzerInjectionPoint(25);
    a20[4];
FuzzerInjectionPoint(26);
    const v23 = { ...v12, h: v14, f: a18, c: -10184 };
FuzzerInjectionPoint(27);
    v23[4];
FuzzerInjectionPoint(28);
    v23[4] = v23;
FuzzerInjectionPoint(29);
    return v23;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f17.e = f17;
FuzzerInjectionPoint(32);
const v25 = f17.constructor;
FuzzerInjectionPoint(33);
v25(-12391);
FuzzerInjectionPoint(34);
try { v25(v15); } catch (e) {}
FuzzerInjectionPoint(35);
f17(2, 2, v12);
FuzzerInjectionPoint(36);
const v29 = f17(-10184, 2, v14);
FuzzerInjectionPoint(37);
v29.f;
FuzzerInjectionPoint(38);
f17(-10184, -12391, v15);
FuzzerInjectionPoint(39);
function f34() {
FuzzerInjectionPoint(40);
    return 4096;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f34.caller = f34;
FuzzerInjectionPoint(43);
const v37 = new Float32Array(64);
FuzzerInjectionPoint(44);
v37[58] = v37;
FuzzerInjectionPoint(45);
new Int32Array(1);
FuzzerInjectionPoint(46);
Int8Array.BYTES_PER_ELEMENT = Int8Array;
FuzzerInjectionPoint(47);
const v43 = new Int8Array();
FuzzerInjectionPoint(48);
v43[5] = v43;
FuzzerInjectionPoint(49);
const v44 = [536870888,-12,-4294967296];
FuzzerInjectionPoint(50);
try { v44.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(51);
const v46 = [3,-128,-329231956,14,-6428,-36250];
FuzzerInjectionPoint(52);
v46[5] = v46;
FuzzerInjectionPoint(53);
[-4,-65537,832990348,9007199254740991,4];
FuzzerInjectionPoint(54);
let v49;
FuzzerInjectionPoint(55);
try { v49 = ("f").padEnd(-10184); } catch (e) {}
FuzzerInjectionPoint(56);
try { v49.trimRight(); } catch (e) {}
FuzzerInjectionPoint(57);
try { ("m").search(Int8Array); } catch (e) {}
FuzzerInjectionPoint(58);
let v54;
FuzzerInjectionPoint(59);
try { v54 = ("m").blink(); } catch (e) {}
FuzzerInjectionPoint(60);
let v55;
FuzzerInjectionPoint(61);
try { v55 = v54.valueOf(); } catch (e) {}
FuzzerInjectionPoint(62);
const v56 = v55?.split;
FuzzerInjectionPoint(63);
try { new v56(); } catch (e) {}
FuzzerInjectionPoint(64);
const v58 = [1e-15,1000000.0,-1000000.0,1000000.0,-6.965542426146804,130441.7403413055,145.8229456360334,2.9711760071016773];
FuzzerInjectionPoint(65);
try { v58.flat(); } catch (e) {}
FuzzerInjectionPoint(66);
v58[5] = v58;
FuzzerInjectionPoint(67);
const v60 = v58[1];
FuzzerInjectionPoint(68);
v60 - v60;
FuzzerInjectionPoint(69);
[1000000000000.0,-2.2250738585072014e-308,3.0,439.11720329257355,-693.4194929826108,-1e-15,1e-15];
FuzzerInjectionPoint(70);
const v63 = [1.9773320262316632e+307,-4.0,-1000000000000.0,1000000000000.0,-521287.94508580765,1000000.0,1000.0,9.4373953962102,-100.59344391477066];
FuzzerInjectionPoint(71);
let v64;
FuzzerInjectionPoint(72);
try { v64 = v63.pop(); } catch (e) {}
FuzzerInjectionPoint(73);
const v66 = NaN ^ NaN;
FuzzerInjectionPoint(74);
-2.220446049250313e-16 + -2.220446049250313e-16;
FuzzerInjectionPoint(75);
~45.46373475054338;
FuzzerInjectionPoint(76);
function f72() {
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
try { f72.apply(v66, Int8Array); } catch (e) {}
FuzzerInjectionPoint(79);
function f74() {
FuzzerInjectionPoint(80);
    return v46;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
const v75 = [f72];
FuzzerInjectionPoint(83);
v75[0] = v75;
FuzzerInjectionPoint(84);
const v76 = [v75];
FuzzerInjectionPoint(85);
const v77 = [v75,v75];
FuzzerInjectionPoint(86);
let v78;
FuzzerInjectionPoint(87);
try { v78 = v77.copyWithin("m", v44); } catch (e) {}
FuzzerInjectionPoint(88);
v78[1][0];
FuzzerInjectionPoint(89);
class C81 extends f74 {

    static 268435441 = v76;

    2588481671;

    static #a;

}
FuzzerInjectionPoint(94);
try { C81(); } catch (e) {}
FuzzerInjectionPoint(95);
const v83 = new C81();
FuzzerInjectionPoint(96);
const v84 = v83.slice(v64, v29);
FuzzerInjectionPoint(97);
try { v84.at(2); } catch (e) {}
FuzzerInjectionPoint(98);
new C81();
FuzzerInjectionPoint(99);
new C81();
FuzzerInjectionPoint(100);
const v88 = new C81();
FuzzerInjectionPoint(101);
try { v88.findLastIndex(f3); } catch (e) {}
FuzzerInjectionPoint(102);
256 | 256;
FuzzerInjectionPoint(103);
new Int8Array(f72);
FuzzerInjectionPoint(104);
Uint32Array.prototype = Uint32Array;
FuzzerInjectionPoint(105);
Uint32Array.length = Uint32Array;
FuzzerInjectionPoint(106);
const v99 = new Uint32Array(3127);
FuzzerInjectionPoint(107);
2455 - 2455;
FuzzerInjectionPoint(108);
-2455;
FuzzerInjectionPoint(109);
2455 % 2455;
FuzzerInjectionPoint(110);
const v105 = new BigInt64Array(2455);
FuzzerInjectionPoint(111);
function f106() {
FuzzerInjectionPoint(112);
    return v99;
FuzzerInjectionPoint(113);
}
FuzzerInjectionPoint(114);
function f107(a108, a109, a110, a111) {
FuzzerInjectionPoint(115);
    a110[1129];
FuzzerInjectionPoint(116);
    a109--;
FuzzerInjectionPoint(117);
    const v124 = {

        get g() {
FuzzerInjectionPoint(119);
            const v118 = 3 || 6;
FuzzerInjectionPoint(120);
            !this;
FuzzerInjectionPoint(121);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(122);
            6 >>> 3;
FuzzerInjectionPoint(123);
            Math.log(6);
FuzzerInjectionPoint(124);
            return v118 || v118;
FuzzerInjectionPoint(125);
        },

    };
FuzzerInjectionPoint(127);
    const v125 = v124?.constructor;
FuzzerInjectionPoint(128);
    try { v125.defineProperty(v46, v125, 9); } catch (e) {}
FuzzerInjectionPoint(129);
    let v127;
FuzzerInjectionPoint(130);
    try { v127 = new v125("function"); } catch (e) {}
FuzzerInjectionPoint(131);
    v127[2] = v127;
FuzzerInjectionPoint(132);
    return a111;
FuzzerInjectionPoint(133);
}
FuzzerInjectionPoint(134);
let v128 = f107(256, 256, v105, v99);
FuzzerInjectionPoint(135);
try { v128.toString(); } catch (e) {}
FuzzerInjectionPoint(136);
const v130 = f107(2455, 3127, BigInt64Array, v128);
FuzzerInjectionPoint(137);
try { v130.join(); } catch (e) {}
FuzzerInjectionPoint(138);
const v132 = f107++;
FuzzerInjectionPoint(139);
v132 / v132;
FuzzerInjectionPoint(140);
const v134 = f106();
FuzzerInjectionPoint(141);
v134[520];
FuzzerInjectionPoint(142);
const v136 = f106();
FuzzerInjectionPoint(143);
v136[904] = v136;
FuzzerInjectionPoint(144);
const v137 = f106();
FuzzerInjectionPoint(145);
v137[1142] = v137;
FuzzerInjectionPoint(146);
%OptimizeMaglevOnNextCall(f106);
FuzzerInjectionPoint(147);
let v138 = f106();
FuzzerInjectionPoint(148);
const v139 = v138?.findLastIndex;
FuzzerInjectionPoint(149);
try { v139(); } catch (e) {}
FuzzerInjectionPoint(150);
try { v139(v139); } catch (e) {}
FuzzerInjectionPoint(151);
let v142;
FuzzerInjectionPoint(152);
try { v142 = v139(NaN); } catch (e) {}
FuzzerInjectionPoint(153);
v142 ?? v142;
FuzzerInjectionPoint(154);
[v128,v138,...BigInt64Array] = v134;
FuzzerInjectionPoint(155);
new Uint32Array();
FuzzerInjectionPoint(156);
Date.bind();
FuzzerInjectionPoint(157);
new Date();