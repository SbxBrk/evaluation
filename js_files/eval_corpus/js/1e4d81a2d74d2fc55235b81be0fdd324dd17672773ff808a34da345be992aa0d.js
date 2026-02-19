
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [-4294967296,14,-4294967295,-4294967296,9,9,-65537,0,129];
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    return a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Float64Array.signDisplay = f0;
FuzzerInjectionPoint(9);
try { v4.toLocaleString(f5, Float64Array); } catch (e) {}
FuzzerInjectionPoint(10);