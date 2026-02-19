
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = ("object")[2];
FuzzerInjectionPoint(5);
const v5 = this.Intl.NumberFormat;
FuzzerInjectionPoint(6);
try { v5(v2, f0); } catch (e) {}
FuzzerInjectionPoint(7);