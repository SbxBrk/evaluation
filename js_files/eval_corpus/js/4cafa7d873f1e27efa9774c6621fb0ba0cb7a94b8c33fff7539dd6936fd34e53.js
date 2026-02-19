
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = /Xn/mdvg;
FuzzerInjectionPoint(5);
const t3 = ("toTimeString").constructor;
FuzzerInjectionPoint(6);
t3(F0).match(v2);
FuzzerInjectionPoint(7);