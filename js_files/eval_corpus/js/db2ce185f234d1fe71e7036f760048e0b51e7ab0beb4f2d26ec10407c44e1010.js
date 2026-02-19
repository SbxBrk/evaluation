
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return 3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int16Array.toString = f2;
FuzzerInjectionPoint(5);
Int16Array.years = Int16Array;
FuzzerInjectionPoint(6);
Int16Array.microseconds = Int16Array;
FuzzerInjectionPoint(7);
Int16Array.milliseconds = Int16Array;
FuzzerInjectionPoint(8);
Int16Array.minutes = Int16Array;
FuzzerInjectionPoint(9);
const t8 = this.Intl.DurationFormat;
FuzzerInjectionPoint(10);
const v8 = new t8();
FuzzerInjectionPoint(11);
v8.formatToParts(Int16Array);
FuzzerInjectionPoint(12);