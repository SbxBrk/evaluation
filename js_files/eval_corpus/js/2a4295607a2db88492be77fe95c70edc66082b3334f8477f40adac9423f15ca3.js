
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    return 4096;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F1[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(8);
Object.defineProperty(Uint8Array, "useGrouping", { value: F1 });
FuzzerInjectionPoint(9);
try { (4).toLocaleString(undefined, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(10);