
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0.minimumFractionDigits = f0;
FuzzerInjectionPoint(4);
try { (257).toLocaleString(f0, f0); } catch (e) {}
FuzzerInjectionPoint(5);