
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = new ArrayBuffer(a1);
FuzzerInjectionPoint(3);
    v5.transfer.apply(16);
FuzzerInjectionPoint(4);
    return a1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
try { f0(f0, f0); } catch (e) {}
FuzzerInjectionPoint(7);