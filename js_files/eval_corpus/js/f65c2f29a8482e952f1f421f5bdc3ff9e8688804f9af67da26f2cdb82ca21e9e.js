
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
const v4 = new t0();
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    return 4.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v4.valueOf = f5;
FuzzerInjectionPoint(7);
try { v4.format(v4); } catch (e) {}
FuzzerInjectionPoint(8);