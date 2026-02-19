
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = (-2.2250738585072014e-308).toString(2.814193789850467);
FuzzerInjectionPoint(4);
const v5 = new Uint8Array(v3, v3);
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    return Uint8Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    return v3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(12);
    Object.defineProperty(v5, a10, { enumerable: true, get: f7, set: f6 });
FuzzerInjectionPoint(13);
    return a9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { f8(C0, v3); } catch (e) {}