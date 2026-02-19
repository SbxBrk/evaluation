
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int32Array.toString = f0;
FuzzerInjectionPoint(5);
const v4 = this.Intl;
FuzzerInjectionPoint(6);
const v5 = v4.RelativeTimeFormat;
FuzzerInjectionPoint(7);
const v6 = new v5(Int32Array, Int32Array, v4, v5, this);
FuzzerInjectionPoint(8);
try { v6.format(Int32Array); } catch (e) {}
FuzzerInjectionPoint(9);