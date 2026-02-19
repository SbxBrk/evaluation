
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new Proxy(Uint32Array, {});
FuzzerInjectionPoint(4);
    Int16Array in v7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0(F0);
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);