
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v2 = v1.toUTCString();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C4 extends f3 {

}
FuzzerInjectionPoint(8);
C4.importedStringConstants = v2;
FuzzerInjectionPoint(9);
const v7 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(10);
const v10 = this.WebAssembly.Module;
FuzzerInjectionPoint(11);
try { new v10(v7, C4); } catch (e) {}