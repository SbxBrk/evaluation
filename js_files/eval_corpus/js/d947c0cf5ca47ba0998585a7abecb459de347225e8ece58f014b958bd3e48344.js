
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(5);
v7[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(6);
const v10 = new v7();
FuzzerInjectionPoint(7);
try { v10.formatToParts(4294967296, v7); } catch (e) {}
FuzzerInjectionPoint(8);