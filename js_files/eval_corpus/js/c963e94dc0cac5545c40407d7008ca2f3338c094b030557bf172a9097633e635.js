
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
const v4 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(7);
const v7 = this.WebAssembly.Module;
FuzzerInjectionPoint(8);
try { new v7(v4, C1); } catch (e) {}