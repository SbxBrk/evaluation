
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
C0.toString = f1;
FuzzerInjectionPoint(7);
const v2 = new C0();
FuzzerInjectionPoint(8);
v2.length = C0;
FuzzerInjectionPoint(9);
function f3() {
FuzzerInjectionPoint(10);
    return f3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C4 extends f3 {

}
FuzzerInjectionPoint(14);
Object.defineProperty(C4, "builtins", { value: v2 });
FuzzerInjectionPoint(15);
const v7 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(16);
const v10 = this.WebAssembly.Module;
FuzzerInjectionPoint(17);
try { new v10(v7, C4); } catch (e) {}