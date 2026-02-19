
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(9);
FuzzerInjectionPoint(2);
const v5 = new Uint16Array(9);
FuzzerInjectionPoint(3);
try { Float64Array.from(Float64Array); } catch (e) {}
FuzzerInjectionPoint(4);
const v9 = new Float64Array(2872);
FuzzerInjectionPoint(5);
v9[2466] = v9;
FuzzerInjectionPoint(6);
function F10(a12, a13, a14) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    a12 >>> a12;
FuzzerInjectionPoint(9);
    this.c = a14;
FuzzerInjectionPoint(10);
    this.d = v5;
FuzzerInjectionPoint(11);
    this.f = a12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { F10.bind(v5); } catch (e) {}
FuzzerInjectionPoint(14);
const v17 = new F10(9, 2872, 2872);
FuzzerInjectionPoint(15);
const v18 = new F10(9, 9, 2872);
FuzzerInjectionPoint(16);
v18.f = v18;
FuzzerInjectionPoint(17);
const v19 = new F10(2872, 2872, 9);
FuzzerInjectionPoint(18);
class C20 extends Uint16Array {

    o(a22, a23) {
FuzzerInjectionPoint(20);
        a23 &= a23;
FuzzerInjectionPoint(21);
        v5[this] &= 9;
FuzzerInjectionPoint(22);
        [-16,10000,-1824763477,-9,-9007199254740990,-53847,1582365204,536870912,515,-256];
FuzzerInjectionPoint(23);
        [8,128,7908,-418413821,257,13,1297088200,1];
FuzzerInjectionPoint(24);
        return [-9007199254740992];
FuzzerInjectionPoint(25);
    }

    static [Uint16Array];

    #h = v19;

    [Int32Array];

    g;

    #g;

    static 4;

    static [9];

}
FuzzerInjectionPoint(34);
C20[9] = C20;
FuzzerInjectionPoint(35);
new C20();
FuzzerInjectionPoint(36);
const v28 = new C20();
FuzzerInjectionPoint(37);
new C20();
FuzzerInjectionPoint(38);
const v30 = /EmBa*?a+b(?!\1(a\1)\1)\1/usgy;
FuzzerInjectionPoint(39);
const v31 = /(?<a>.)/vsi;
FuzzerInjectionPoint(40);
v31.c = v31;
FuzzerInjectionPoint(41);
/wyabc+?/mdvgy;
FuzzerInjectionPoint(42);
try { Set.bind(v17); } catch (e) {}
FuzzerInjectionPoint(43);
const v36 = /9[\ca]/dgy;
FuzzerInjectionPoint(44);
class C37 extends Set {

    [v36] = v36;

}
FuzzerInjectionPoint(47);
C37.prototype = C37;
FuzzerInjectionPoint(48);
let v40 = -Infinity;
FuzzerInjectionPoint(49);
v40--;
FuzzerInjectionPoint(50);
!-45375;
FuzzerInjectionPoint(51);
v40 & v40;
FuzzerInjectionPoint(52);
v40 >> C37;
FuzzerInjectionPoint(53);
const v48 = Date();
FuzzerInjectionPoint(54);
try { v48.codePointAt(Set); } catch (e) {}
FuzzerInjectionPoint(55);
try {
FuzzerInjectionPoint(56);
} finally {
FuzzerInjectionPoint(57);
    function F50(a52, a53, a54, a55) {
FuzzerInjectionPoint(58);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
9 & 9;
FuzzerInjectionPoint(62);
Date.UTC(3459, 512, 9, 9, 512, 9);
FuzzerInjectionPoint(63);
4.933148128288371 + 4.933148128288371;
FuzzerInjectionPoint(64);
[-37173,-4294967296,-65536,8,-588908727];
FuzzerInjectionPoint(65);
[-35600,536870887,54297,127,3897,-1,10,-1,8];
FuzzerInjectionPoint(66);
v30[65535] = C20;
FuzzerInjectionPoint(67);
try { Date.parse(Int32Array); } catch (e) {}
FuzzerInjectionPoint(68);
v28[Symbol.asyncDispose] = v9;
FuzzerInjectionPoint(69);
[-9223372036854775807,-65535,-1024,9223372036854775807,-798025449,-16,-2,-62287,536870888];
FuzzerInjectionPoint(70);
class C71 {

}
FuzzerInjectionPoint(72);
C71.length;
FuzzerInjectionPoint(73);
("Dpc")[0];
FuzzerInjectionPoint(74);
function f76(a77, a78) {
FuzzerInjectionPoint(75);
    const v79 = a78?.constructor;
FuzzerInjectionPoint(76);
    try { new v79(a77); } catch (e) {}
FuzzerInjectionPoint(77);
    const v81 = {

        [a77]: a77,

        d: WeakSet,

        [WeakSet]: a78,

        h: "Dpc",

        [f76]: WeakSet,

        b: C71,

    };
FuzzerInjectionPoint(85);
    const v82 = v81?.b;
FuzzerInjectionPoint(86);
    try { new v82(); } catch (e) {}
FuzzerInjectionPoint(87);
    class C86 {

        [a77] = -2147483647;

    }
FuzzerInjectionPoint(90);
    try { new C86(); } catch (e) {}
FuzzerInjectionPoint(91);
    const v88 = new C86();
FuzzerInjectionPoint(92);
    try { v88.toString(); } catch (e) {}
FuzzerInjectionPoint(93);
    function f90(a91, a92, a93) {
FuzzerInjectionPoint(94);
        a91 ?? a91;
FuzzerInjectionPoint(95);
        a92 ?? a92;
FuzzerInjectionPoint(96);
        const v98 = {

            ...a93,

            ...v88,

            set d(a97) {
FuzzerInjectionPoint(100);
            },

        };
FuzzerInjectionPoint(102);
        return v98;
FuzzerInjectionPoint(103);
    }
FuzzerInjectionPoint(104);
    f90();
FuzzerInjectionPoint(105);
}
FuzzerInjectionPoint(106);
f76.e = f76;
FuzzerInjectionPoint(107);
const v102 = new Uint8Array(255);
FuzzerInjectionPoint(108);
const v103 = v102.find(f76);
FuzzerInjectionPoint(109);
v103 ?? v103;