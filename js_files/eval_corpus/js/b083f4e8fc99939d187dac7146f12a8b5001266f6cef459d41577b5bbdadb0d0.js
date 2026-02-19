
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = F2.constructor;
FuzzerInjectionPoint(5);
try { v7(7.830355988917297e+307, Int16Array); } catch (e) {}
FuzzerInjectionPoint(6);