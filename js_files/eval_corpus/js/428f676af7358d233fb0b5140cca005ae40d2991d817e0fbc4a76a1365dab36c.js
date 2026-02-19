
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v2 = f0();
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new Uint8ClampedArray();
FuzzerInjectionPoint(8);
for (let v12 = 0; v12 < 25; v12++) {
FuzzerInjectionPoint(9);
    class C15 extends Date {

        constructor(a17, a18) {
FuzzerInjectionPoint(11);
            super(-12);
FuzzerInjectionPoint(12);
            try { a17(-12, a18, -12); } catch (e) {}
FuzzerInjectionPoint(13);
            [-484650.3532841231,-Infinity,-451754.58086045575,-4.0,-9.547215675110424e+307,-1000000.0,Infinity];
FuzzerInjectionPoint(14);
        }

    }
FuzzerInjectionPoint(16);
    new C15();
FuzzerInjectionPoint(17);
    new C15();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new Array();
FuzzerInjectionPoint(20);
const v25 = Array();
FuzzerInjectionPoint(21);
const v26 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(22);
const v27 = {};
FuzzerInjectionPoint(23);
new BigInt64Array();
FuzzerInjectionPoint(24);
function f31(a32, a33) {
FuzzerInjectionPoint(25);
    a32[1] = a32;
FuzzerInjectionPoint(26);
    return { __proto__: v25 };
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f31.length;
FuzzerInjectionPoint(29);
v25[4] = f3;
FuzzerInjectionPoint(30);
f31(v26).slice(v25);