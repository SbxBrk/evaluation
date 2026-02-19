
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = ({}).constructor;
FuzzerInjectionPoint(5);
try { v5.create(F0, "9"); } catch (e) {}
FuzzerInjectionPoint(6);