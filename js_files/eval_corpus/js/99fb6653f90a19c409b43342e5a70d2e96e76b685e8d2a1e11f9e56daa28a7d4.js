
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-46859,-46859,-46859,-46859];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return false;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const t5 = this.Intl.Locale;
FuzzerInjectionPoint(7);
const v9 = new t5(v1);
FuzzerInjectionPoint(8);
const v10 = v9.getTextInfo;
FuzzerInjectionPoint(9);
try { v10.call(-46859); } catch (e) {}
FuzzerInjectionPoint(10);