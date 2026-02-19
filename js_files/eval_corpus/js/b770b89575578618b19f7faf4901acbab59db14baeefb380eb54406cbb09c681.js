
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = -15;
FuzzerInjectionPoint(4);
    this.d = -15;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
let v5 = 10;
FuzzerInjectionPoint(9);
for (; v5--;) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = new F0();
FuzzerInjectionPoint(12);
v7.h = v7;
FuzzerInjectionPoint(13);
function F8(a10) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    a10.h = a10;
FuzzerInjectionPoint(16);
    a10.d = a10;
FuzzerInjectionPoint(17);
    this.c = a10;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v11 = new F8(v4);
FuzzerInjectionPoint(20);
const v12 = v11?.constructor;
FuzzerInjectionPoint(21);
try { new v12(v11); } catch (e) {}
FuzzerInjectionPoint(22);
const v14 = new F8(v4);
FuzzerInjectionPoint(23);
const v15 = v14?.__defineSetter__;
FuzzerInjectionPoint(24);
try { new v15(v3, v11); } catch (e) {}
FuzzerInjectionPoint(25);
const v17 = new F8(v7);
FuzzerInjectionPoint(26);
class C18 extends F0 {

    static 82;

    n(a20, a21) {
FuzzerInjectionPoint(29);
        [F0,a21] = a20;
FuzzerInjectionPoint(30);
        for (let i24 = 0, i25 = 10; i24 < i25; i24++, i25--) {
FuzzerInjectionPoint(31);
            new Worker(Uint8Array, { type: "function" });
FuzzerInjectionPoint(32);
            a20 / a21;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        return v14;
FuzzerInjectionPoint(35);
    }

}
FuzzerInjectionPoint(37);
C18[82] = C18;
FuzzerInjectionPoint(38);
const v39 = new C18();
FuzzerInjectionPoint(39);
v39.e = v39;
FuzzerInjectionPoint(40);
new C18();
FuzzerInjectionPoint(41);
const v41 = new C18();
FuzzerInjectionPoint(42);
v41.h = v41;
FuzzerInjectionPoint(43);
let v43;
FuzzerInjectionPoint(44);
try { v43 = new Map(); } catch (e) {}
FuzzerInjectionPoint(45);
try { v43.set(v17, v17); } catch (e) {}
FuzzerInjectionPoint(46);
const v45 = new Map();
FuzzerInjectionPoint(47);
try { v45.get(v3); } catch (e) {}
FuzzerInjectionPoint(48);
let v47;
FuzzerInjectionPoint(49);
try { v47 = v45.clear(); } catch (e) {}
FuzzerInjectionPoint(50);
v47 ?? v47;
FuzzerInjectionPoint(51);
WeakMap.constructor;
FuzzerInjectionPoint(52);
function f52(a53) {
FuzzerInjectionPoint(53);
    const v57 = {

        toString(a55, a56) {
FuzzerInjectionPoint(55);
            return a53;
FuzzerInjectionPoint(56);
        },

    };
FuzzerInjectionPoint(58);
    return v57;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
const v58 = f52(f52);
FuzzerInjectionPoint(61);
const v61 = ({}).toString.constructor;
FuzzerInjectionPoint(62);
try { v61(v58); } catch (e) {}
FuzzerInjectionPoint(63);
class C63 extends Uint8ClampedArray {

    constructor(a65, a66) {
FuzzerInjectionPoint(65);
    }

}
FuzzerInjectionPoint(67);
try { new C63(F0, F0); } catch (e) {}
FuzzerInjectionPoint(68);
C63.BYTES_PER_ELEMENT = C63;
FuzzerInjectionPoint(69);
function F68(a70) {
FuzzerInjectionPoint(70);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
try { F68(v14); } catch (e) {}
FuzzerInjectionPoint(73);
function f72() {
FuzzerInjectionPoint(74);
    return f72;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
-2 != -2;
FuzzerInjectionPoint(77);
class C77 {

    static [1.5554632819502635e+308] = 1.5554632819502635e+308;

    static #b;

}
FuzzerInjectionPoint(81);
const v80 = [];
FuzzerInjectionPoint(82);
function f81() {
FuzzerInjectionPoint(83);
    const v85 = {

        a: BigInt64Array,

        [v80]: 3.0,

        h: 9007199254740991,

        ...C77,

        __proto__: v80,

        valueOf() {
FuzzerInjectionPoint(90);
            try { this.reverse(); } catch (e) {}
FuzzerInjectionPoint(91);
            const t1 = "dNd";
FuzzerInjectionPoint(92);
            t1[2699094064] -= v80;
FuzzerInjectionPoint(93);
            return C18;
FuzzerInjectionPoint(94);
        },

    };
FuzzerInjectionPoint(96);
    return C63;
FuzzerInjectionPoint(97);
}