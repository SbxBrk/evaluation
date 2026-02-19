
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ({}).constructor;
FuzzerInjectionPoint(3);
    try { v5.setPrototypeOf(a3); } catch (e) {}
FuzzerInjectionPoint(4);
    return ({}).constructor;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f0();
FuzzerInjectionPoint(7);
try { v9.defineProperties(); } catch (e) {}
FuzzerInjectionPoint(8);
f0(f0, f0, f0);
FuzzerInjectionPoint(9);