
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(Uint8Array, "useGrouping", { value: F1 });
FuzzerInjectionPoint(5);
try { (4).toLocaleString(undefined, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(6);