
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = F0.arguments;
FuzzerInjectionPoint(5);
const v7 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(6);
try { new v7(v7, v4); } catch (e) {}
FuzzerInjectionPoint(7);