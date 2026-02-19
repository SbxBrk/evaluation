
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array();
FuzzerInjectionPoint(2);
const v6 = new Float64Array(1917);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    const v8 = { 10000: 7, ...v6 };
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C9 extends f7 {

}
FuzzerInjectionPoint(9);
new C9();
FuzzerInjectionPoint(10);
function f12() {
FuzzerInjectionPoint(11);
    const v13 = v2.fill(4, 1917, f7);
FuzzerInjectionPoint(12);
    v13[256] -= f7;
FuzzerInjectionPoint(13);
    return v13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Uint32Array.toString = f12;
FuzzerInjectionPoint(16);
const v16 = new Int8Array(156);
FuzzerInjectionPoint(17);
const v17 = v16[32];
FuzzerInjectionPoint(18);
try { v17.toString(Uint32Array); } catch (e) {}