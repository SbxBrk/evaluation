
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

}
FuzzerInjectionPoint(6);
const v3 = C2[3171028808];
FuzzerInjectionPoint(7);
const t6 = this.Intl.NumberFormat;
FuzzerInjectionPoint(8);
const v7 = t6(v3, F0);
FuzzerInjectionPoint(9);
try { v7.formatRange(F0, v3); } catch (e) {}