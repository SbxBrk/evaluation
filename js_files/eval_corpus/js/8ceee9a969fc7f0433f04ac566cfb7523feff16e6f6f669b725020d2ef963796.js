
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try { new Date(-4096, -4096, Date, F0, -4096, 1000000.0, -17910n); } catch (e) {}
FuzzerInjectionPoint(5);