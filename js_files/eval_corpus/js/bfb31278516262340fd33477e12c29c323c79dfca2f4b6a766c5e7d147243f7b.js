
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    return a7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C8 {

    constructor(a10) {
FuzzerInjectionPoint(11);
        Object.defineProperty(this, "p26", { set: C8 });
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
-0.5198200289036876 / -0.5198200289036876;
FuzzerInjectionPoint(15);
undefined ?? undefined;
FuzzerInjectionPoint(16);
("apply").matchAll("apply");
FuzzerInjectionPoint(17);
function f23() {
FuzzerInjectionPoint(18);
    class C24 {

    }
FuzzerInjectionPoint(20);
    function F25(a27, a28, a29) {
FuzzerInjectionPoint(21);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    let v31 = -2.0;
FuzzerInjectionPoint(24);
    Math.fround();
FuzzerInjectionPoint(25);
    41803 !== 41803;
FuzzerInjectionPoint(26);
    const v49 = {

        [Uint8ClampedArray]: Uint8ClampedArray,

        m(a37, a38) {
FuzzerInjectionPoint(29);
            let v41 = -1242605751;
FuzzerInjectionPoint(30);
            v41++;
FuzzerInjectionPoint(31);
            return v41;
FuzzerInjectionPoint(32);
        },

        d: 41803,

        __proto__: "execution",

        o(a44, a45) {
FuzzerInjectionPoint(36);
            a44 = this;
FuzzerInjectionPoint(37);
        },

        10000: 10,

        type: 165.67646399318187,

        [10](a48) {
FuzzerInjectionPoint(41);
        },

        2433: "apply",

    };
FuzzerInjectionPoint(44);
    try { v49.o(C24, 41803); } catch (e) {}
FuzzerInjectionPoint(45);
    return v49;
FuzzerInjectionPoint(46);
    const v51 = ++v31;
FuzzerInjectionPoint(47);
    Math.cosh();
FuzzerInjectionPoint(48);
    Math.tanh(v51);
FuzzerInjectionPoint(49);
    class C55 extends Uint8ClampedArray {

    }
FuzzerInjectionPoint(51);
    function f56() {
FuzzerInjectionPoint(52);
        eval();
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    function F60(a62) {
FuzzerInjectionPoint(55);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    function f64() {
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    ([17631,59285,9007199254740990]).unshift();
FuzzerInjectionPoint(60);
    function F67() {
FuzzerInjectionPoint(61);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(62);
        Int16Array();
FuzzerInjectionPoint(63);
    }
FuzzerInjectionPoint(64);
    const v71 = new Int16Array();
FuzzerInjectionPoint(65);
    function f72(a73) {
FuzzerInjectionPoint(66);
        v71[6] = 10;
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
f23();
FuzzerInjectionPoint(70);
const v75 = f23();
FuzzerInjectionPoint(71);
-4 | 256;
FuzzerInjectionPoint(72);
new Int8Array(3568);
FuzzerInjectionPoint(73);
const v82 = v75?.__lookupSetter__;
FuzzerInjectionPoint(74);
try { new v82(undefined); } catch (e) {}
FuzzerInjectionPoint(75);
function f84() {
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
new Uint32Array(3127);
FuzzerInjectionPoint(78);
function f89() {
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
f89();
FuzzerInjectionPoint(81);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(82);
let v91 = 10n;
FuzzerInjectionPoint(83);
let v93 = /(sa\sc)/v;
FuzzerInjectionPoint(84);
const v96 = ("valueOf")[2];
FuzzerInjectionPoint(85);
try { v96.p(); } catch (e) {}
FuzzerInjectionPoint(86);
const v98 = [];
FuzzerInjectionPoint(87);
function f101(a102) {
FuzzerInjectionPoint(88);
    const v110 = {

        valueOf(a104) {
FuzzerInjectionPoint(90);
            let v105;
FuzzerInjectionPoint(91);
            try { v105 = a104(a102, a102, 165.67646399318187, a104, -520.4720784109506); } catch (e) {}
FuzzerInjectionPoint(92);
            v105?.[8];
FuzzerInjectionPoint(93);
        },

        get a() {
FuzzerInjectionPoint(95);
            return [[-353980.3709317227,v98,165.67646399318187,a102]];
FuzzerInjectionPoint(96);
        },

        4147777986: a102,

    };
FuzzerInjectionPoint(99);
}
FuzzerInjectionPoint(100);
const v111 = f101(-520.4720784109506);
FuzzerInjectionPoint(101);
const v112 = f101(-353980.3709317227);
FuzzerInjectionPoint(102);
const v113 = f101(165.67646399318187);
FuzzerInjectionPoint(103);
class C114 {

    valueOf(a116, a117) {
FuzzerInjectionPoint(105);
        const v118 = [v113,v98,165.67646399318187];
FuzzerInjectionPoint(106);
        [v93,v91,a116] = C114;
FuzzerInjectionPoint(107);
        let v120;
FuzzerInjectionPoint(108);
        try { v120 = this["o"](165.67646399318187, -903579474n, 4, v113, "o"); } catch (e) {}
FuzzerInjectionPoint(109);
        v112.a;
FuzzerInjectionPoint(110);
        try { new v120(-4294967296, -903579474n, f5, v120); } catch (e) {}
FuzzerInjectionPoint(111);
        4 / 4;
FuzzerInjectionPoint(112);
        return v118;
FuzzerInjectionPoint(113);
    }

    static [v113] = v111;

}
FuzzerInjectionPoint(116);
f23();