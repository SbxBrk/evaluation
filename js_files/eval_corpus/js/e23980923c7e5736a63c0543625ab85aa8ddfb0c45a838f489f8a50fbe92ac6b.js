
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = -34682;
FuzzerInjectionPoint(2);
v2 = 4;
FuzzerInjectionPoint(3);
/(\x01)/uy;
FuzzerInjectionPoint(4);
/[\p{Script_Extensions=Mongolian}&&\p{Number}]F\p{Script=Greek}a(?:b)/udsy;
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    const v10 = {

        get b() {
FuzzerInjectionPoint(8);
            return f7;
FuzzerInjectionPoint(9);
        },

        d: 0.49564533636201014,

    };
FuzzerInjectionPoint(12);
    return f7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f13() {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f13();
FuzzerInjectionPoint(17);
function f16() {
FuzzerInjectionPoint(18);
    return v15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new Uint8ClampedArray();
FuzzerInjectionPoint(21);
for (let v25 = 0; v25 < 25; v25++) {
FuzzerInjectionPoint(22);
    class C28 extends Date {

        constructor(a30, a31) {
FuzzerInjectionPoint(24);
            super();
FuzzerInjectionPoint(25);
            try { a30(-12, a31); } catch (e) {}
FuzzerInjectionPoint(26);
            [-484650.3532841231,-Infinity,-451754.58086045575,-4.0,-9.547215675110424e+307,-1000000.0,Infinity];
FuzzerInjectionPoint(27);
        }

    }
FuzzerInjectionPoint(29);
    new C28();
FuzzerInjectionPoint(30);
    new C28();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
Array();
FuzzerInjectionPoint(33);
const v38 = Array();
FuzzerInjectionPoint(34);
v38[Symbol] = f13;
FuzzerInjectionPoint(35);
v38[4] = v38;
FuzzerInjectionPoint(36);
[-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(37);
const v41 = {};
FuzzerInjectionPoint(38);
("-8").replaceAll("-8");
FuzzerInjectionPoint(39);
Symbol.iterator.description;
FuzzerInjectionPoint(40);
new BigInt64Array();
FuzzerInjectionPoint(41);
function f50(a51, a52) {
FuzzerInjectionPoint(42);
    return { __proto__: v38 };
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
v38[4] = f16;
FuzzerInjectionPoint(45);
f50().slice();