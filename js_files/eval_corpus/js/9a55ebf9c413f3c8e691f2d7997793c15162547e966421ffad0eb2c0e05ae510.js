
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = this.WebAssembly;
FuzzerInjectionPoint(5);
try { v2.promising(f0); } catch (e) {}
FuzzerInjectionPoint(6);