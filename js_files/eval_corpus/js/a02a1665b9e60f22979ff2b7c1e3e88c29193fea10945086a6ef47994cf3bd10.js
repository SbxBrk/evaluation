
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.days = Int8Array;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return -65535n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Int8Array.toString = f2;
FuzzerInjectionPoint(6);
const v7 = constructor(f2, constructor).Intl.DurationFormat;
FuzzerInjectionPoint(7);
const v8 = new v7(v7, constructor, f2, v7, f2);
FuzzerInjectionPoint(8);
try { v8.formatToParts(Int8Array); } catch (e) {}
FuzzerInjectionPoint(9);