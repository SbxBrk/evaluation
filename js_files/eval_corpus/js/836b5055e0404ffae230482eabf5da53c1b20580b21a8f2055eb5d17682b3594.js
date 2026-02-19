
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString(a2, a3) {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v4 = new C0();
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    return a6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f9() {
FuzzerInjectionPoint(11);
    v4 != "";
FuzzerInjectionPoint(12);
    return f5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5[Symbol.species] = f9;
FuzzerInjectionPoint(15);
const v15 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(16);
function f16() {
FuzzerInjectionPoint(17);
    return f5;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
Object.defineProperty(v15, "constructor", { enumerable: true, get: f16 });
FuzzerInjectionPoint(20);
try { v15.slice(ArrayBuffer, C0); } catch (e) {}