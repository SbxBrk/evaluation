
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4294967296,14,-4294967295,-4294967296,9,9,-65537,0,129];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Float64Array.roundingPriority = f1;
FuzzerInjectionPoint(6);
try { v0.toLocaleString(f1, Float64Array); } catch (e) {}
FuzzerInjectionPoint(7);