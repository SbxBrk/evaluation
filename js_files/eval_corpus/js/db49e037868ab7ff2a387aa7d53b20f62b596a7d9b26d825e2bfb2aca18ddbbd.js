
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return false;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
const t5 = this.Intl.Locale;
FuzzerInjectionPoint(7);
const v8 = new t5(v0);
FuzzerInjectionPoint(8);
const t7 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(9);
new t7(v8);
FuzzerInjectionPoint(10);