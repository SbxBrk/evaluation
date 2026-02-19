
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    p(a4) {
FuzzerInjectionPoint(3);
    }

    #m(a6, a7) {
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v8 = new C2();
FuzzerInjectionPoint(8);
try { v8.toLocaleString("function"); } catch (e) {}
FuzzerInjectionPoint(9);
const v10 = new C2();
FuzzerInjectionPoint(10);
const v11 = [1752891130,-4294967296,-43088];
FuzzerInjectionPoint(11);
const v12 = [34643,268435439,0,9223372036854775807,268435441,798211105,268435439];
FuzzerInjectionPoint(12);
const v13 = [-8,-111985337,10,34700541,-1333755952,664311186,4,14,3,-4294967297];
FuzzerInjectionPoint(13);
const v16 = new Float32Array(15);
FuzzerInjectionPoint(14);
v16.c = v16;
FuzzerInjectionPoint(15);
new Int16Array(0);
FuzzerInjectionPoint(16);
let v20 = 1299;
FuzzerInjectionPoint(17);
function f21() {
FuzzerInjectionPoint(18);
    return v11;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
try { f21(); } catch (e) {}
FuzzerInjectionPoint(21);
Array();
FuzzerInjectionPoint(22);
const v27 = new Uint32Array();
FuzzerInjectionPoint(23);
v27[85] |= 65535;
FuzzerInjectionPoint(24);
const v29 = Date();
FuzzerInjectionPoint(25);
new Int32Array(127);
FuzzerInjectionPoint(26);
const v35 = {

    [Symbol]() {
FuzzerInjectionPoint(28);
    },

};
FuzzerInjectionPoint(30);
try { v29.setTime(Date); } catch (e) {}
FuzzerInjectionPoint(31);
[2147483648,20992,-4,63831,-1948255109,6934];
FuzzerInjectionPoint(32);
[-6285,1811915728,-1895860551,6,-866557017,512,-520252740,409601741,-2147483647,-278426485];
FuzzerInjectionPoint(33);
[-6,-1078734620,52795,16,-4294967296,255,65536];
FuzzerInjectionPoint(34);
function f40() {
FuzzerInjectionPoint(35);
    return v12;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f40.length;
FuzzerInjectionPoint(38);
/\P{Decimal_Number}/mdvy;
FuzzerInjectionPoint(39);
/Ga$abc+/vgy.unicodeSets;
FuzzerInjectionPoint(40);
/a?(ab|cde)\x014Ky4/mui;
FuzzerInjectionPoint(41);
new Uint32Array(3127);
FuzzerInjectionPoint(42);
v20--;
FuzzerInjectionPoint(43);
new Float64Array(v20);
FuzzerInjectionPoint(44);
const v53 = new Set();
FuzzerInjectionPoint(45);
try { v53.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(46);
const t45 = 1893772524;
FuzzerInjectionPoint(47);
t45.g = Function = 0;
FuzzerInjectionPoint(48);
Function.c &&= Function;
FuzzerInjectionPoint(49);
let v59;
FuzzerInjectionPoint(50);
try {
FuzzerInjectionPoint(51);
const t0 = 0;
FuzzerInjectionPoint(52);
v59 = t0(0, 1893772524, Function, 1281337352);
FuzzerInjectionPoint(53);
} catch (e) {}
FuzzerInjectionPoint(54);
v59 ?? v59;
FuzzerInjectionPoint(55);
const v61 = new Float32Array(0);
FuzzerInjectionPoint(56);
try { new BigUint64Array(34, 34, Float32Array); } catch (e) {}
FuzzerInjectionPoint(57);
const v65 = new BigUint64Array(34);
FuzzerInjectionPoint(58);
const v67 = 7 - 7;
FuzzerInjectionPoint(59);
v67 <= v67;
FuzzerInjectionPoint(60);
try { new Uint8ClampedArray(v65, 0, v59); } catch (e) {}
FuzzerInjectionPoint(61);
v59 /= v67;
FuzzerInjectionPoint(62);
const v72 = [Reflect];
FuzzerInjectionPoint(63);
try { v72.some(v20); } catch (e) {}
FuzzerInjectionPoint(64);
const v75 = Reflect.construct(BigUint64Array, v72, Float32Array).copyWithin;
FuzzerInjectionPoint(65);
try { new v75(1281337352, 1893772524); } catch (e) {}
FuzzerInjectionPoint(66);
const v77 = %WasmArray();
FuzzerInjectionPoint(67);
v61.buffer;
FuzzerInjectionPoint(68);
for (let v79 = 0; v79 < 5; v79++) {
FuzzerInjectionPoint(69);
    v13["p" + v79] = v79;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
const v82 = new Uint8ClampedArray(7);
FuzzerInjectionPoint(72);
v82[6];
FuzzerInjectionPoint(73);
function F84(a86) {
FuzzerInjectionPoint(74);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
class C87 extends F84 {

}
FuzzerInjectionPoint(78);
let v88;
FuzzerInjectionPoint(79);
try { v88 = new C87(); } catch (e) {}
FuzzerInjectionPoint(80);
const v89 = v88?.constructor;
FuzzerInjectionPoint(81);
try { new v89(); } catch (e) {}
FuzzerInjectionPoint(82);
const v91 = new Float32Array();
FuzzerInjectionPoint(83);
v91.BYTES_PER_ELEMENT = v91;
FuzzerInjectionPoint(84);
const v95 = { maxByteLength: 3879 };
FuzzerInjectionPoint(85);
const v97 = new SharedArrayBuffer(3879);
FuzzerInjectionPoint(86);
v97.byteLength = v97;
FuzzerInjectionPoint(87);
const v98 = new Uint8ClampedArray(v97);
FuzzerInjectionPoint(88);
v98[1626];
FuzzerInjectionPoint(89);
const v100 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(90);
new Float32Array(F84, ...v100, 4096, C87, ...v91);
FuzzerInjectionPoint(91);
let v102 = -36123;
FuzzerInjectionPoint(92);
-v102;
FuzzerInjectionPoint(93);
-(v102++);
FuzzerInjectionPoint(94);
v102 ??= 4096;
FuzzerInjectionPoint(95);
try { v10.p(C2); } catch (e) {}
FuzzerInjectionPoint(96);
const v107 = new C2();
FuzzerInjectionPoint(97);
function F108(a110, a111, a112) {
FuzzerInjectionPoint(98);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(99);
}
FuzzerInjectionPoint(100);
const v113 = new F108(C2, v10, C2);
FuzzerInjectionPoint(101);
const v114 = new F108(C2, "function", v8);
FuzzerInjectionPoint(102);
const v115 = v114?.b;
FuzzerInjectionPoint(103);
try { new v115(); } catch (e) {}
FuzzerInjectionPoint(104);
const v117 = new F108(v107, "undefined", v8);
FuzzerInjectionPoint(105);
function f118(a119, a120, a121) {
FuzzerInjectionPoint(106);
    return {};
FuzzerInjectionPoint(107);
}
FuzzerInjectionPoint(108);
f118(v117, v113, v107);
FuzzerInjectionPoint(109);
f118(v113, v114, v10);
FuzzerInjectionPoint(110);
const v125 = f118(v114, v113, v107);
FuzzerInjectionPoint(111);
v125.e = v125;
FuzzerInjectionPoint(112);
class C126 {

    #o(a128) {
FuzzerInjectionPoint(114);
    }

}
FuzzerInjectionPoint(116);
for (let v129 = 0; v129 < 5; v129++) {
FuzzerInjectionPoint(117);
}
FuzzerInjectionPoint(118);
const v130 = new C126();
FuzzerInjectionPoint(119);
v130[9] = v130;
FuzzerInjectionPoint(120);
new C126();
FuzzerInjectionPoint(121);
const v132 = C126[9];
FuzzerInjectionPoint(122);
v132 ?? v132;
FuzzerInjectionPoint(123);
try { new Set(); } catch (e) {}
FuzzerInjectionPoint(124);
let v135;
FuzzerInjectionPoint(125);
try { v135 = new Set(); } catch (e) {}
FuzzerInjectionPoint(126);
const v136 = v135?.clear;
FuzzerInjectionPoint(127);
try { new v136(); } catch (e) {}
FuzzerInjectionPoint(128);
const v138 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(129);
const v140 = new Int16Array(1655);
FuzzerInjectionPoint(130);
v140[441];
FuzzerInjectionPoint(131);
try { new BigUint64Array(C2, BigUint64Array, v107); } catch (e) {}
FuzzerInjectionPoint(132);
const v144 = BigUint64Array[183];
FuzzerInjectionPoint(133);
Float64Array.prototype = Float64Array;
FuzzerInjectionPoint(134);
function f145() {
FuzzerInjectionPoint(135);
    return 3879;
FuzzerInjectionPoint(136);
}
FuzzerInjectionPoint(137);
function f146() {
FuzzerInjectionPoint(138);
}
FuzzerInjectionPoint(139);
[f145];
FuzzerInjectionPoint(140);
const v148 = [f145,f145];
FuzzerInjectionPoint(141);
try { v148.at(241); } catch (e) {}
FuzzerInjectionPoint(142);
class C150 extends f146 {

    2588481671;

}
FuzzerInjectionPoint(145);
try { Math.expm1(v144); } catch (e) {}
FuzzerInjectionPoint(146);
let v153 = 13;
FuzzerInjectionPoint(147);
v153--;
FuzzerInjectionPoint(148);
Math.asin();
FuzzerInjectionPoint(149);
const v156 = new C150();
FuzzerInjectionPoint(150);
v156[2588481671] = v156;
FuzzerInjectionPoint(151);
C150.arguments = C150;
FuzzerInjectionPoint(152);
const v157 = new C150();
FuzzerInjectionPoint(153);
try { new v157(); } catch (e) {}
FuzzerInjectionPoint(154);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(155);
let v161;
FuzzerInjectionPoint(156);
try { v161 = new Int8Array(v148, BigUint64Array, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(157);
try { v161.filter(v132); } catch (e) {}
FuzzerInjectionPoint(158);
new Int8Array();
FuzzerInjectionPoint(159);
const v165 = Uint32Array.from(v138);
FuzzerInjectionPoint(160);
v165.g = v165;
FuzzerInjectionPoint(161);
new Uint32Array(3127);
FuzzerInjectionPoint(162);
const v168 = BigInt64Array.name;
FuzzerInjectionPoint(163);
try { v168.padStart(1655); } catch (e) {}
FuzzerInjectionPoint(164);
const v170 = new BigInt64Array(2455);
FuzzerInjectionPoint(165);
function f171() {
FuzzerInjectionPoint(166);
    return C87;
FuzzerInjectionPoint(167);
}
FuzzerInjectionPoint(168);
function f172(a173, a174, a175, a176) {
FuzzerInjectionPoint(169);
}
FuzzerInjectionPoint(170);
f172(256, 256, v170);
FuzzerInjectionPoint(171);
f172 / f172;
FuzzerInjectionPoint(172);
f171();
FuzzerInjectionPoint(173);
const v180 = f171();
FuzzerInjectionPoint(174);
try { v180.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(175);
f171();
FuzzerInjectionPoint(176);
%OptimizeMaglevOnNextCall(f171);
FuzzerInjectionPoint(177);
f171();