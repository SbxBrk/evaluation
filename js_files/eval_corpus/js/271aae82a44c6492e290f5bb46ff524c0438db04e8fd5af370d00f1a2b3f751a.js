
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v5 = ("c").repeat(a3);
FuzzerInjectionPoint(4);
    const v6 = {};
FuzzerInjectionPoint(5);
    v6[Symbol.toStringTag] = v5;
FuzzerInjectionPoint(6);
    function f9(a10) {
FuzzerInjectionPoint(7);
        return a10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v11 = f9.constructor;
FuzzerInjectionPoint(10);
    try { v11(v6, v11); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F0(F0, F0);
FuzzerInjectionPoint(13);