
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return ("callee").charCodeAt(-1480420662);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
const t5 = this.Intl.Locale;
FuzzerInjectionPoint(7);
const v10 = new t5(v0);
FuzzerInjectionPoint(8);
v10.calendars;
FuzzerInjectionPoint(9);