
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 54768;
FuzzerInjectionPoint(4);
    this.c = 54768;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
class C6 extends F0 {

    static {
FuzzerInjectionPoint(11);
        const t10 = {};
FuzzerInjectionPoint(12);
        t10.a = this;
FuzzerInjectionPoint(13);
        const v9 = {};
FuzzerInjectionPoint(14);
        v9.a = this;
FuzzerInjectionPoint(15);
        v9.e = F0;
FuzzerInjectionPoint(16);
        const v10 = {};
FuzzerInjectionPoint(17);
        v10.a = this;
FuzzerInjectionPoint(18);
        v10.e = F0;
FuzzerInjectionPoint(19);
        v10.b = F0;
FuzzerInjectionPoint(20);
        const v11 = {};
FuzzerInjectionPoint(21);
        v11.a = this;
FuzzerInjectionPoint(22);
        v11.e = F0;
FuzzerInjectionPoint(23);
        v11.b = this;
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C6();
FuzzerInjectionPoint(27);
const v13 = new C6();
FuzzerInjectionPoint(28);
new C6();
FuzzerInjectionPoint(29);
class C15 extends F0 {

    static toString(a17, a18) {
FuzzerInjectionPoint(31);
        delete a18[256];
FuzzerInjectionPoint(32);
        try { v5.o(); } catch (e) {}
FuzzerInjectionPoint(33);
        return v13;
FuzzerInjectionPoint(34);
    }

    static #d = v4;

    h;

    static a = v13;

}
FuzzerInjectionPoint(39);
new C15();
FuzzerInjectionPoint(40);
new C15(F0, v13, F0);
FuzzerInjectionPoint(41);
new C15();
FuzzerInjectionPoint(42);
function F24() {
FuzzerInjectionPoint(43);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(44);
    this.g = -33950;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
new F24();
FuzzerInjectionPoint(47);
new F24();
FuzzerInjectionPoint(48);
const v29 = new F24();
FuzzerInjectionPoint(49);
v29.size;
FuzzerInjectionPoint(50);
4096 || 4096;
FuzzerInjectionPoint(51);
const v35 = [-9007199254740990,2011,-43565,62615,2];
FuzzerInjectionPoint(52);
const v36 = [1024];
FuzzerInjectionPoint(53);
function f37(a38, a39) {
FuzzerInjectionPoint(54);
    a38 ?? a38;
FuzzerInjectionPoint(55);
    a39 ?? a39;
FuzzerInjectionPoint(56);
    new BigUint64Array(459);
FuzzerInjectionPoint(57);
    return 4096;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
try { f37(v35, -9223372036854775808); } catch (e) {}
FuzzerInjectionPoint(60);
Object.defineProperty(v36, "toString", { writable: true, enumerable: true, value: f37 });
FuzzerInjectionPoint(61);
const v46 = [9007199254740991];
FuzzerInjectionPoint(62);
-39962 & -39962;
FuzzerInjectionPoint(63);
function f51() {
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
class C52 extends f51 {

}
FuzzerInjectionPoint(67);
try { new C52(); } catch (e) {}
FuzzerInjectionPoint(68);
try { ("Mu").blink(); } catch (e) {}
FuzzerInjectionPoint(69);
function f56() {
FuzzerInjectionPoint(70);
    const v57 = {};
FuzzerInjectionPoint(71);
    v57.b = v57;
FuzzerInjectionPoint(72);
    return v57;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
let v58 = f56();
FuzzerInjectionPoint(75);
Object.defineProperty(v58, "toString", { writable: true, configurable: true, enumerable: true, value: f37 });
FuzzerInjectionPoint(76);
const v59 = v58?.b;
FuzzerInjectionPoint(77);
v59.valueOf = f56;
FuzzerInjectionPoint(78);
let v60;
FuzzerInjectionPoint(79);
try { v60 = new v59(); } catch (e) {}
FuzzerInjectionPoint(80);
v60 ?? v60;
FuzzerInjectionPoint(81);
const v62 = [-865879.4747004735];
FuzzerInjectionPoint(82);
BigUint64Array.c = BigUint64Array;
FuzzerInjectionPoint(83);
function f64(a65, a66) {
FuzzerInjectionPoint(84);
    a65 ?? a65;
FuzzerInjectionPoint(85);
    const v70 = new Uint32Array(3127);
FuzzerInjectionPoint(86);
    function f71() {
FuzzerInjectionPoint(87);
        return v70;
FuzzerInjectionPoint(88);
    }
FuzzerInjectionPoint(89);
    return v46;
FuzzerInjectionPoint(90);
}
FuzzerInjectionPoint(91);
BigUint64Array.valueOf = f64;
FuzzerInjectionPoint(92);
Float32Array.d = Float32Array;
FuzzerInjectionPoint(93);
Float32Array[2] = Float32Array;
FuzzerInjectionPoint(94);
const v73 = new Float32Array(Float32Array);
FuzzerInjectionPoint(95);
function f74() {
FuzzerInjectionPoint(96);
    -163530867 * -163530867;
FuzzerInjectionPoint(97);
    const v77 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(98);
    v77[0];
FuzzerInjectionPoint(99);
    v77.constructor = f74;
FuzzerInjectionPoint(100);
    try { v77.slice(v36, "Mu"); } catch (e) {}
FuzzerInjectionPoint(101);
    v77.at();
FuzzerInjectionPoint(102);
    for (let v81 = 0; v81 < 5; v81++) {
FuzzerInjectionPoint(103);
        const v82 = v81 * v81;
FuzzerInjectionPoint(104);
        v82 + v82;
FuzzerInjectionPoint(105);
        const v84 = v81 - v81;
FuzzerInjectionPoint(106);
        v84 - v84;
FuzzerInjectionPoint(107);
        const v86 = v77[v81];
FuzzerInjectionPoint(108);
        v86 & v86;
FuzzerInjectionPoint(109);
        -v86;
FuzzerInjectionPoint(110);
        ~(v58--);
FuzzerInjectionPoint(111);
        const v91 = [v86];
FuzzerInjectionPoint(112);
        try { v91.push(v36); } catch (e) {}
FuzzerInjectionPoint(113);
        let v93 = v91[0];
FuzzerInjectionPoint(114);
        v93++;
FuzzerInjectionPoint(115);
        v91[0];
FuzzerInjectionPoint(116);
    }
FuzzerInjectionPoint(117);
    function f97(a98) {
FuzzerInjectionPoint(118);
        a98 >>> a98;
FuzzerInjectionPoint(119);
        const v100 = a98 / a98;
FuzzerInjectionPoint(120);
        v100 >> v100;
FuzzerInjectionPoint(121);
        const v105 = {

            a: -4294967295,

            a: -163530867,

            ...v62,

            get f() {
FuzzerInjectionPoint(126);
            },

            set b(a104) {
FuzzerInjectionPoint(128);
                super[a104] = this;
FuzzerInjectionPoint(129);
            },

        };
FuzzerInjectionPoint(131);
        v105[0] = v105;
FuzzerInjectionPoint(132);
    }
FuzzerInjectionPoint(133);
    const v106 = f97?.constructor;
FuzzerInjectionPoint(134);
    try { new v106(-39962); } catch (e) {}
FuzzerInjectionPoint(135);
    f97(-4294967295);
FuzzerInjectionPoint(136);
    Symbol.e = Symbol;
FuzzerInjectionPoint(137);
    Symbol ?? Symbol;
FuzzerInjectionPoint(138);
    const v111 = Symbol ?? Symbol;
FuzzerInjectionPoint(139);
    v111 ?? v111;
FuzzerInjectionPoint(140);
    let v114;
FuzzerInjectionPoint(141);
    try { v114 = new Uint8ClampedArray(v73, Uint8ClampedArray, "Mu"); } catch (e) {}
FuzzerInjectionPoint(142);
    const v115 = v114[2];
FuzzerInjectionPoint(143);
    v115 % v115;
FuzzerInjectionPoint(144);
    1 !== 1;
FuzzerInjectionPoint(145);
    const v119 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(146);
    function f120() {
FuzzerInjectionPoint(147);
        let v121 = -15;
FuzzerInjectionPoint(148);
        v121++;
FuzzerInjectionPoint(149);
        return 128;
FuzzerInjectionPoint(150);
    }
FuzzerInjectionPoint(151);
    v119[Symbol.toPrimitive] = f120;
FuzzerInjectionPoint(152);
    v119[0] = v119;
FuzzerInjectionPoint(153);
}
FuzzerInjectionPoint(154);
let v125;
FuzzerInjectionPoint(155);
try { v125 = new f74(); } catch (e) {}
FuzzerInjectionPoint(156);
v125.g = v125;
FuzzerInjectionPoint(157);
const v126 = f74();
FuzzerInjectionPoint(158);
v126 ?? v126;
FuzzerInjectionPoint(159);
f74 ?? f74;
FuzzerInjectionPoint(160);
%OptimizeMaglevOnNextCall(f74);
FuzzerInjectionPoint(161);
f74();