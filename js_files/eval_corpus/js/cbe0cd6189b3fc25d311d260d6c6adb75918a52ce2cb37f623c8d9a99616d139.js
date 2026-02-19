
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    m(a4) {
FuzzerInjectionPoint(3);
        this[a4] = a4;
FuzzerInjectionPoint(4);
        this.a = this;
FuzzerInjectionPoint(5);
        return a4;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C2();
FuzzerInjectionPoint(9);
new C2();
FuzzerInjectionPoint(10);
[NaN,-0.0,NaN];
FuzzerInjectionPoint(11);
class C10 extends C2 {

    a;

}
FuzzerInjectionPoint(14);
new C10();
FuzzerInjectionPoint(15);
try { Float64Array.from(); } catch (e) {}
FuzzerInjectionPoint(16);
Float64Array[2466] = Float64Array;
FuzzerInjectionPoint(17);
function F19(a21, a22, a23) {
FuzzerInjectionPoint(18);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    return 1024;
FuzzerInjectionPoint(20);
    this.c = a23;
FuzzerInjectionPoint(21);
    this.d = 9;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F19(9, 2872);
FuzzerInjectionPoint(24);
const v26 = new F19(9);
FuzzerInjectionPoint(25);
v26.f = v26;
FuzzerInjectionPoint(26);
class C27 extends Uint16Array {

    o(a29, a30) {
FuzzerInjectionPoint(28);
        a30 &= a30;
FuzzerInjectionPoint(29);
        Uint16Array[this] &= 9;
FuzzerInjectionPoint(30);
        [-16,10000,-1824763477,-9,-9007199254740990,-53847,1582365204,536870912,515,-256];
FuzzerInjectionPoint(31);
        [8,128,7908,-418413821,257,13,1297088200,1];
FuzzerInjectionPoint(32);
    }

    static [Int32Array];

    [Int32Array];

    static 4;

}
FuzzerInjectionPoint(37);
/9[\ca]/dgy;
FuzzerInjectionPoint(38);
class C35 extends Set {

}
FuzzerInjectionPoint(40);
C35.prototype = C35;
FuzzerInjectionPoint(41);
let v37 = -Infinity;
FuzzerInjectionPoint(42);
v37--;
FuzzerInjectionPoint(43);
v37 >> C35;
FuzzerInjectionPoint(44);
Date().codePointAt(Set);
FuzzerInjectionPoint(45);
9 & 9;
FuzzerInjectionPoint(46);
Date.UTC(3459, 512, 9);
FuzzerInjectionPoint(47);
[-35600,536870887,54297,127,3897,-1,10,-1,8];
FuzzerInjectionPoint(48);
try { Date.parse(); } catch (e) {}
FuzzerInjectionPoint(49);
[-9223372036854775807,-65535,-1024,9223372036854775807,-798025449,-16,-2,-62287,536870888];
FuzzerInjectionPoint(50);
class C54 {

}
FuzzerInjectionPoint(52);
C54.length;
FuzzerInjectionPoint(53);
("Dpc")[0];
FuzzerInjectionPoint(54);
function f59(a60, a61) {
FuzzerInjectionPoint(55);
    a61.constructor;
FuzzerInjectionPoint(56);
    class C64 {

    }
FuzzerInjectionPoint(58);
    new C64();
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
const v68 = new Int32Array(129);
FuzzerInjectionPoint(61);
v68["toSorted"]();
FuzzerInjectionPoint(62);
new Uint8Array(255);