
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
6 - 6;
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    let v9 = "n";
FuzzerInjectionPoint(4);
    v9.link(1073741823);
FuzzerInjectionPoint(5);
    const v15 = {

        [55000](a12) {
FuzzerInjectionPoint(7);
            const v13 = %WasmStruct();
FuzzerInjectionPoint(8);
            v13[84] = v13;
FuzzerInjectionPoint(9);
            v9 &= v9;
FuzzerInjectionPoint(10);
            55000 instanceof a12;
FuzzerInjectionPoint(11);
            return a12;
FuzzerInjectionPoint(12);
        },

        c: v9,

    };
FuzzerInjectionPoint(15);
    v15[55000] = v15;
FuzzerInjectionPoint(16);
    return v15;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v16 = f6();
FuzzerInjectionPoint(19);
f6.d = f6;
FuzzerInjectionPoint(20);
const v17 = [f6];
FuzzerInjectionPoint(21);
try { v17.reduceRight(f6); } catch (e) {}
FuzzerInjectionPoint(22);
const v19 = [v17,f6,f6,v16];
FuzzerInjectionPoint(23);
[v19,v16,f6];
FuzzerInjectionPoint(24);
0.6999560135022361 >> 0.6999560135022361;
FuzzerInjectionPoint(25);
Set.length = Set;
FuzzerInjectionPoint(26);
function f25() {
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
function f26() {
FuzzerInjectionPoint(29);
    return f25;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f26.prototype = f26;
FuzzerInjectionPoint(32);
const v27 = [f25];
FuzzerInjectionPoint(33);
[f25,f25,f25];
FuzzerInjectionPoint(34);
class C29 extends f26 {

    static 268435441 = v27;

    get h() {
FuzzerInjectionPoint(37);
        const v31 = %WasmArray();
FuzzerInjectionPoint(38);
        Math.asin(f25);
FuzzerInjectionPoint(39);
        Math.clz32();
FuzzerInjectionPoint(40);
        Math.cosh(13);
FuzzerInjectionPoint(41);
    }

}
FuzzerInjectionPoint(43);
C29.prototype = C29;
FuzzerInjectionPoint(44);
const v37 = new C29();
FuzzerInjectionPoint(45);
v37.length = v37;
FuzzerInjectionPoint(46);
new Int8Array(f25);
FuzzerInjectionPoint(47);
const v43 = new Uint32Array(3127);
FuzzerInjectionPoint(48);
let v46 = new BigInt64Array();
FuzzerInjectionPoint(49);
function f47() {
FuzzerInjectionPoint(50);
    return v43;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
function f48(a49, a50, a51, a52) {
FuzzerInjectionPoint(53);
    const v60 = {

        get g() {
FuzzerInjectionPoint(55);
            const v57 = 3 || 6;
FuzzerInjectionPoint(56);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(57);
            Math.log(6);
FuzzerInjectionPoint(58);
            return v57;
FuzzerInjectionPoint(59);
        },

    };
FuzzerInjectionPoint(61);
    return a52;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f48(2455, 3127, BigInt64Array, v46);
FuzzerInjectionPoint(64);
f48 / f48;
FuzzerInjectionPoint(65);
const v63 = f47();
FuzzerInjectionPoint(66);
%PrepareFunctionForOptimization(f47);
FuzzerInjectionPoint(67);
const v64 = f47();
FuzzerInjectionPoint(68);
try { v64.subarray(-5.771959226483423, -5.771959226483423); } catch (e) {}
FuzzerInjectionPoint(69);
f47();
FuzzerInjectionPoint(70);
let v67 = f47();
FuzzerInjectionPoint(71);
[v46,v67,...BigInt64Array] = v63;
FuzzerInjectionPoint(72);
try { new Date(v19); } catch (e) {}
FuzzerInjectionPoint(73);
1073741823 != 1073741823;
FuzzerInjectionPoint(74);
try { new BigUint64Array(1e-15, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(75);
Symbol.isConcatSpreadable;
FuzzerInjectionPoint(76);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(77);
Uint8Array.d = Uint8Array;
FuzzerInjectionPoint(78);
(185)[79];
FuzzerInjectionPoint(79);
([]).copyWithin(43065);
FuzzerInjectionPoint(80);
const v88 = [];
FuzzerInjectionPoint(81);
const v89 = [];
FuzzerInjectionPoint(82);
v89[Symbol] = 185;
FuzzerInjectionPoint(83);
const v92 = v89.concat(BigUint64Array).includes();
FuzzerInjectionPoint(84);
v92 && v92;
FuzzerInjectionPoint(85);
[185,v89];
FuzzerInjectionPoint(86);
function f95() {
FuzzerInjectionPoint(87);
    const v96 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(88);
    try { v96.every(v88); } catch (e) {}
FuzzerInjectionPoint(89);
    for (let v98 = 0; v98 < 32; v98++) {
FuzzerInjectionPoint(90);
        v98 >> v98;
FuzzerInjectionPoint(91);
        Symbol["p" + v98] = v98;
FuzzerInjectionPoint(92);
    }
FuzzerInjectionPoint(93);
    for (let v102 = 0; v102 < 5; v102++) {
FuzzerInjectionPoint(94);
        const v103 = v102 & v102;
FuzzerInjectionPoint(95);
        v103 ^ v103;
FuzzerInjectionPoint(96);
        const v105 = v96[v102];
FuzzerInjectionPoint(97);
        v105 >> v105;
FuzzerInjectionPoint(98);
        let v107 = v105 * v105;
FuzzerInjectionPoint(99);
        v107--;
FuzzerInjectionPoint(100);
        v105 != v105;
FuzzerInjectionPoint(101);
    }
FuzzerInjectionPoint(102);
    const v113 = -4294967295 != -4294967295;
FuzzerInjectionPoint(103);
    v113 || v113;
FuzzerInjectionPoint(104);
    undefined ?? undefined;
FuzzerInjectionPoint(105);
    return f95;
FuzzerInjectionPoint(106);
}
FuzzerInjectionPoint(107);
f95.d = f95;
FuzzerInjectionPoint(108);
f95();
FuzzerInjectionPoint(109);
f95();
FuzzerInjectionPoint(110);
%OptimizeMaglevOnNextCall(f95);
FuzzerInjectionPoint(111);
const v118 = f95();
FuzzerInjectionPoint(112);
function f119() {
FuzzerInjectionPoint(113);
}
FuzzerInjectionPoint(114);
let v120;
FuzzerInjectionPoint(115);
try { v120 = v118(); } catch (e) {}
FuzzerInjectionPoint(116);
v120();