
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new ArrayBuffer();
FuzzerInjectionPoint(4);
    Reflect.construct(DataView, [v7], ArrayBuffer);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0(F0, F0, F0, F0);
FuzzerInjectionPoint(7);