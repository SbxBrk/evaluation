
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483648,10,10000,4294967297];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return -929215099;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.toString = f1;
FuzzerInjectionPoint(6);
Int8Array.minutes = v0;
FuzzerInjectionPoint(7);
const t6 = constructor(v0, constructor, constructor, f1).Intl.DurationFormat;
FuzzerInjectionPoint(8);
const v9 = new t6();
FuzzerInjectionPoint(9);
v9.formatToParts(Int8Array);
FuzzerInjectionPoint(10);