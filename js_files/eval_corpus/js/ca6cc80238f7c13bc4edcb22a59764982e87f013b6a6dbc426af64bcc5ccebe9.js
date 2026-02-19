
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/c\x3z9sa{12,/giy;
FuzzerInjectionPoint(2);
const v6 = {};
FuzzerInjectionPoint(3);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
    const v12 = ({}).constructor;
FuzzerInjectionPoint(5);
    try { v12.defineProperties(v6, a10); } catch (e) {}
FuzzerInjectionPoint(6);
    return undefined;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f7();
FuzzerInjectionPoint(9);
f7(f7, f7, f7);
FuzzerInjectionPoint(10);