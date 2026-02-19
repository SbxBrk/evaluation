
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 5;
FuzzerInjectionPoint(4);
    this.a = 5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
const v6 = [v4,v4];
FuzzerInjectionPoint(10);
[F0,v4,[v6]];
FuzzerInjectionPoint(11);
let v9 = 536870887n;
FuzzerInjectionPoint(12);
v9--;
FuzzerInjectionPoint(13);
const t11 = "h";
FuzzerInjectionPoint(14);
t11[0] = "h";
FuzzerInjectionPoint(15);
try { ("gTmJ").matchAll(v6); } catch (e) {}
FuzzerInjectionPoint(16);
let v17 = 7;
FuzzerInjectionPoint(17);
v17++;
FuzzerInjectionPoint(18);
const v21 = [1524948769,10000];
FuzzerInjectionPoint(19);
let v22;
FuzzerInjectionPoint(20);
try { v22 = v21.flat(); } catch (e) {}
FuzzerInjectionPoint(21);
try { v22.flat(); } catch (e) {}
FuzzerInjectionPoint(22);
[2147483648,4294967295,536870888,1,-8155,9,-268435456];
FuzzerInjectionPoint(23);
const v25 = [6,424735477,0,536870912,7];
FuzzerInjectionPoint(24);
v25[4];
FuzzerInjectionPoint(25);
const v27 = v25[4];
FuzzerInjectionPoint(26);
v27 - v27;
FuzzerInjectionPoint(27);
const v29 = /a.S+/udsg;
FuzzerInjectionPoint(28);
v29.unicodeSets = v29;
FuzzerInjectionPoint(29);
/\p{gc=Nd}/muy;
FuzzerInjectionPoint(30);
const v31 = /cabc+/mdvgi;
FuzzerInjectionPoint(31);
v31.unicodeSets;
FuzzerInjectionPoint(32);
let v34 = 352484809;
FuzzerInjectionPoint(33);
v34++;
FuzzerInjectionPoint(34);
let v36 = 2147483648;
FuzzerInjectionPoint(35);
v36 + v36;
FuzzerInjectionPoint(36);
v36++;
FuzzerInjectionPoint(37);
9007199254740992n & 9007199254740992n;
FuzzerInjectionPoint(38);
let v44 = 6 - 6;
FuzzerInjectionPoint(39);
v44++;
FuzzerInjectionPoint(40);
function f47() {
FuzzerInjectionPoint(41);
    55000 >>> 55000;
FuzzerInjectionPoint(42);
    1073741823 * 1073741823;
FuzzerInjectionPoint(43);
    let v52 = "n";
FuzzerInjectionPoint(44);
    const v53 = v52.link(1073741823);
FuzzerInjectionPoint(45);
    try { v53.codePointAt(v31); } catch (e) {}
FuzzerInjectionPoint(46);
    const v59 = {

        [55000](a56) {
FuzzerInjectionPoint(48);
            const v57 = %WasmStruct();
FuzzerInjectionPoint(49);
            v57[84] = v57;
FuzzerInjectionPoint(50);
            v52 &= v52;
FuzzerInjectionPoint(51);
            55000 instanceof a56;
FuzzerInjectionPoint(52);
            return a56;
FuzzerInjectionPoint(53);
        },

        c: v52,

    };
FuzzerInjectionPoint(56);
    const v60 = v59[55000];
FuzzerInjectionPoint(57);
    try { new v60(v52); } catch (e) {}
FuzzerInjectionPoint(58);
    v59[55000] = v59;
FuzzerInjectionPoint(59);
    return v59;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
const v62 = f47();
FuzzerInjectionPoint(62);
v62[55000] = v62;
FuzzerInjectionPoint(63);
const v63 = v62[55000];
FuzzerInjectionPoint(64);
v63.ignoreCase = v63;
FuzzerInjectionPoint(65);
f47.d = f47;
FuzzerInjectionPoint(66);
const v64 = [f47];
FuzzerInjectionPoint(67);
v64[0] = v64;
FuzzerInjectionPoint(68);
try { v64.reduceRight(f47); } catch (e) {}
FuzzerInjectionPoint(69);
const v66 = [v64,f47,f47,v62];
FuzzerInjectionPoint(70);
[v66,v62,f47];
FuzzerInjectionPoint(71);
-5.771959226483423 % -5.771959226483423;
FuzzerInjectionPoint(72);
const v71 = 0.6999560135022361 * 0.6999560135022361;
FuzzerInjectionPoint(73);
const v74 = Set.prototype?.symmetricDifference;
FuzzerInjectionPoint(74);
try { new v74(v22); } catch (e) {}
FuzzerInjectionPoint(75);
Set.length = Set;
FuzzerInjectionPoint(76);
function f76() {
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
function f77() {
FuzzerInjectionPoint(79);
    return f76;
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
f77.arguments = f77;
FuzzerInjectionPoint(82);
f77.e = f77;
FuzzerInjectionPoint(83);
f77.prototype = f77;
FuzzerInjectionPoint(84);
const v78 = [f76];
FuzzerInjectionPoint(85);
[f76,f76,f76];
FuzzerInjectionPoint(86);
class C80 extends f77 {

    static 268435441 = v78;

    get h() {
FuzzerInjectionPoint(89);
        const v82 = %WasmArray();
FuzzerInjectionPoint(90);
        Math.asin(f76);
FuzzerInjectionPoint(91);
        Math.clz32();
FuzzerInjectionPoint(92);
        Math.cosh(13);
FuzzerInjectionPoint(93);
    }

}
FuzzerInjectionPoint(95);
C80.prototype = C80;
FuzzerInjectionPoint(96);
const v88 = new C80();
FuzzerInjectionPoint(97);
v88.caller = v88;
FuzzerInjectionPoint(98);
v88.length = v88;
FuzzerInjectionPoint(99);
v88.length = v88;
FuzzerInjectionPoint(100);
256 << 256;
FuzzerInjectionPoint(101);
try { Int8Array.bind("h"); } catch (e) {}
FuzzerInjectionPoint(102);
const v93 = new Int8Array(f76);
FuzzerInjectionPoint(103);
let v94;
FuzzerInjectionPoint(104);
try { v94 = v93.reduce(v93); } catch (e) {}
FuzzerInjectionPoint(105);
const v97 = new Uint32Array(3127);
FuzzerInjectionPoint(106);
v97.byteOffset = v97;
FuzzerInjectionPoint(107);
let v100 = new BigInt64Array();
FuzzerInjectionPoint(108);
let v101;
FuzzerInjectionPoint(109);
try { v101 = v100.sort(-6n); } catch (e) {}
FuzzerInjectionPoint(110);
v101 ?? v101;
FuzzerInjectionPoint(111);
function f103() {
FuzzerInjectionPoint(112);
    return v97;
FuzzerInjectionPoint(113);
}
FuzzerInjectionPoint(114);
function f104(a105, a106, a107, a108) {
FuzzerInjectionPoint(115);
    a105 & a105;
FuzzerInjectionPoint(116);
    const v110 = a105--;
FuzzerInjectionPoint(117);
    v110 >>> v110;
FuzzerInjectionPoint(118);
    a106++;
FuzzerInjectionPoint(119);
    const v124 = {

        get g() {
FuzzerInjectionPoint(121);
            const v117 = new Int16Array(4034);
FuzzerInjectionPoint(122);
            v117[1607] = undefined;
FuzzerInjectionPoint(123);
            const v121 = 3 || 6;
FuzzerInjectionPoint(124);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(125);
            Math.log(6);
FuzzerInjectionPoint(126);
            return v121;
FuzzerInjectionPoint(127);
        },

    };
FuzzerInjectionPoint(129);
    v124.e = v124;
FuzzerInjectionPoint(130);
    return a108;
FuzzerInjectionPoint(131);
}
FuzzerInjectionPoint(132);
const v125 = f104(9223372036854775807, 3127, BigInt64Array, v100);
FuzzerInjectionPoint(133);
try { v125.map(256); } catch (e) {}
FuzzerInjectionPoint(134);
try { v125.subarray(-6n, v71); } catch (e) {}
FuzzerInjectionPoint(135);
f104 / f104;
FuzzerInjectionPoint(136);
const v129 = f103();
FuzzerInjectionPoint(137);
%PrepareFunctionForOptimization(f103);
FuzzerInjectionPoint(138);
const v130 = f103();
FuzzerInjectionPoint(139);
let v131;
FuzzerInjectionPoint(140);
try { v131 = v130.subarray(-5.771959226483423, -5.771959226483423); } catch (e) {}
FuzzerInjectionPoint(141);
try { v131.entries(); } catch (e) {}
FuzzerInjectionPoint(142);
const v133 = f103();
FuzzerInjectionPoint(143);
v133[797] = v133;
FuzzerInjectionPoint(144);
v133[904] = v133;
FuzzerInjectionPoint(145);
let v134 = f103();
FuzzerInjectionPoint(146);
[v100,v134,...BigInt64Array] = v129;
FuzzerInjectionPoint(147);
try { new Date(v66); } catch (e) {}
FuzzerInjectionPoint(148);
1073741823 != 1073741823;
FuzzerInjectionPoint(149);
let v139 = 43065;
FuzzerInjectionPoint(150);
v139++;
FuzzerInjectionPoint(151);
1e-15 * 1e-15;
FuzzerInjectionPoint(152);
let v148;
FuzzerInjectionPoint(153);
try { v148 = new BigUint64Array(1e-15, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(154);
try { v148.entries(); } catch (e) {}
FuzzerInjectionPoint(155);
try { v148.entries(); } catch (e) {}
FuzzerInjectionPoint(156);
let v152;
FuzzerInjectionPoint(157);
try { v152 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(158);
v152 ?? v152;
FuzzerInjectionPoint(159);
Symbol.isConcatSpreadable;
FuzzerInjectionPoint(160);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(161);
185 & 185;
FuzzerInjectionPoint(162);
Uint8Array.d = Uint8Array;
FuzzerInjectionPoint(163);
const v159 = (185)[79];
FuzzerInjectionPoint(164);
v159 ?? v159;
FuzzerInjectionPoint(165);
const v161 = v159 ?? v159;
FuzzerInjectionPoint(166);
v161 ?? v161;
FuzzerInjectionPoint(167);
([]).copyWithin(v139);
FuzzerInjectionPoint(168);
const v165 = [];
FuzzerInjectionPoint(169);
const v166 = [v94];
FuzzerInjectionPoint(170);
Symbol.b = Symbol;
FuzzerInjectionPoint(171);
v166[Symbol] = 185;
FuzzerInjectionPoint(172);
const v168 = v166.concat(BigUint64Array);
FuzzerInjectionPoint(173);
v168[0];
FuzzerInjectionPoint(174);
const v170 = v168.includes();
FuzzerInjectionPoint(175);
!(v170 && v170);
FuzzerInjectionPoint(176);
[185,v166];
FuzzerInjectionPoint(177);
function f174() {
FuzzerInjectionPoint(178);
    const v175 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(179);
    v175?.forEach;
FuzzerInjectionPoint(180);
    let v177;
FuzzerInjectionPoint(181);
    try { v177 = v175.every(v165); } catch (e) {}
FuzzerInjectionPoint(182);
    v177 ?? v177;
FuzzerInjectionPoint(183);
    for (let v179 = 0; v179 < 32; v179++) {
FuzzerInjectionPoint(184);
        v179 >>> v179;
FuzzerInjectionPoint(185);
        v179 >>> v179;
FuzzerInjectionPoint(186);
        v179 >> v179;
FuzzerInjectionPoint(187);
        Symbol["p" + v179] = v179;
FuzzerInjectionPoint(188);
    }
FuzzerInjectionPoint(189);
    for (let v185 = 0; v185 < 5; v185++) {
FuzzerInjectionPoint(190);
        v185 >>> v185;
FuzzerInjectionPoint(191);
        v185 - v185;
FuzzerInjectionPoint(192);
        const v188 = v185 & v185;
FuzzerInjectionPoint(193);
        v188 ^ v188;
FuzzerInjectionPoint(194);
        v175[v185];
FuzzerInjectionPoint(195);
    }
FuzzerInjectionPoint(196);
    undefined ?? undefined;
FuzzerInjectionPoint(197);
    return f174;
FuzzerInjectionPoint(198);
}
FuzzerInjectionPoint(199);
f174.d = f174;
FuzzerInjectionPoint(200);
const v194 = f174();
FuzzerInjectionPoint(201);
v194.d = v194;
FuzzerInjectionPoint(202);
f174();
FuzzerInjectionPoint(203);
%OptimizeMaglevOnNextCall(f174);
FuzzerInjectionPoint(204);
const v196 = f174();
FuzzerInjectionPoint(205);
function f197() {
FuzzerInjectionPoint(206);
}
FuzzerInjectionPoint(207);
let v198;
FuzzerInjectionPoint(208);
try { v198 = v196(); } catch (e) {}
FuzzerInjectionPoint(209);
const v199 = v198();
FuzzerInjectionPoint(210);
let v200;
FuzzerInjectionPoint(211);
try { v200 = v199(); } catch (e) {}
FuzzerInjectionPoint(212);
v200.caller = v200;