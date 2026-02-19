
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
function F4(a6) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    const v7 = this.constructor;
FuzzerInjectionPoint(9);
    try { new v7(F0); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
[4096,-1906150050,-17073,-22051,2147483648,3,19762];
FuzzerInjectionPoint(12);
function f10(a11) {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = [1073741824,-536870912];
FuzzerInjectionPoint(15);
const v14 = constructor();
FuzzerInjectionPoint(16);
try { v14.version(); } catch (e) {}
FuzzerInjectionPoint(17);
4096 >> 4096;
FuzzerInjectionPoint(18);
const v22 = new Float64Array(128);
FuzzerInjectionPoint(19);
try { v12.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(20);
undefined ?? undefined;
FuzzerInjectionPoint(21);
try { v22(Float32Array); } catch (e) {}
FuzzerInjectionPoint(22);
const v28 = new F4();
FuzzerInjectionPoint(23);
-10000;
FuzzerInjectionPoint(24);
6422 >> 6422;
FuzzerInjectionPoint(25);
const v36 = [];
FuzzerInjectionPoint(26);
v36[1];
FuzzerInjectionPoint(27);
delete v36[10];
FuzzerInjectionPoint(28);
let v40;
FuzzerInjectionPoint(29);
try {
FuzzerInjectionPoint(30);
const t0 = -0.0;
FuzzerInjectionPoint(31);
v40 = t0(v28);
FuzzerInjectionPoint(32);
} catch (e) {}
FuzzerInjectionPoint(33);
v40 ?? v40;
FuzzerInjectionPoint(34);
/xyz{1,}?/dvgy;
FuzzerInjectionPoint(35);
/01P(x)(x)(x)\3*\u0060/mvsgy;
FuzzerInjectionPoint(36);
0 < 5;
FuzzerInjectionPoint(37);