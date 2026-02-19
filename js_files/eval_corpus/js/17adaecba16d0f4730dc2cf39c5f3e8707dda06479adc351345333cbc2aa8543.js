
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v12 = {

        [true]() {
FuzzerInjectionPoint(4);
            new Uint8Array(129);
FuzzerInjectionPoint(5);
            new Uint8ClampedArray(2137);
FuzzerInjectionPoint(6);
            new Uint32Array(8);
FuzzerInjectionPoint(7);
            return Uint8Array;
FuzzerInjectionPoint(8);
        },

        257: true,

        [true]: true,

    };
FuzzerInjectionPoint(12);
    return v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
const v14 = f1();
FuzzerInjectionPoint(16);
v14[257] = v14;
FuzzerInjectionPoint(17);
const v15 = f1();
FuzzerInjectionPoint(18);
v15[257] = v15;
FuzzerInjectionPoint(19);
new Map();
FuzzerInjectionPoint(20);
new WeakMap();
FuzzerInjectionPoint(21);
-1000000000.0 === -1000000000.0;
FuzzerInjectionPoint(22);
const v23 = [361081.47932631965,102.94036433713177,-901786.0351652054,881870.4534977057,351.4247111824707,-1.0543666597092569e+308,1.842127418246644e+307,-1.180413126998069e+308];
FuzzerInjectionPoint(23);
v23[2] = v23;
FuzzerInjectionPoint(24);
const v24 = [-9.236787426445884,-734.0489183723737,0.45488047038865487,-7.435161453671972,75308.1566036311,-695.2284565176524,1000.0];
FuzzerInjectionPoint(25);
[8.997781957586843e+307,-Infinity,-2.024482078053092];
FuzzerInjectionPoint(26);
2.220446049250313e-16 * 2.220446049250313e-16;
FuzzerInjectionPoint(27);
class C28 {

    #m(a30) {
FuzzerInjectionPoint(29);
        [2.220446049250313e-16,[2.220446049250313e-16,2.220446049250313e-16]];
FuzzerInjectionPoint(30);
    }

    static #e;

    [2.220446049250313e-16];

    #a;

    536870888 = C28;

    static [2.220446049250313e-16];

}
FuzzerInjectionPoint(37);
const v33 = new C28();
FuzzerInjectionPoint(38);
v33[536870888] = v33;
FuzzerInjectionPoint(39);
const v34 = new Map();
FuzzerInjectionPoint(40);
v34.e = -2.2250738585072014e-308;
FuzzerInjectionPoint(41);
C28.h = v24;
FuzzerInjectionPoint(42);
[-2147483649,49177,257];
FuzzerInjectionPoint(43);
[14,129,-2,14,42851,-1595499190,7,-16476,1174400620,-39699];
FuzzerInjectionPoint(44);
[-46078,6,512,16,4294967297,-1];
FuzzerInjectionPoint(45);
v34[536870888] = v14;
FuzzerInjectionPoint(46);
const v38 = v34[536870888];
FuzzerInjectionPoint(47);
new C28();
FuzzerInjectionPoint(48);
const v40 = new C28();
FuzzerInjectionPoint(49);
let v42;
FuzzerInjectionPoint(50);
try { v42 = ("bigint").small(); } catch (e) {}
FuzzerInjectionPoint(51);
const v43 = ("bigint")?.trimEnd;
FuzzerInjectionPoint(52);
v43.name;
FuzzerInjectionPoint(53);
let v45;
FuzzerInjectionPoint(54);
try { v45 = v43(); } catch (e) {}
FuzzerInjectionPoint(55);
v45 ?? v45;
FuzzerInjectionPoint(56);
const v47 = { h: v38, g: v40 };
FuzzerInjectionPoint(57);
v42 / -2147483649;