
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    v5.has = Int16Array;
FuzzerInjectionPoint(5);
    const v7 = new Proxy(Uint32Array, v5);
FuzzerInjectionPoint(6);
    Int16Array in v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { new F1(Int16Array); } catch (e) {}
FuzzerInjectionPoint(9);