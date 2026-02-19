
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
const v4 = Symbol.toPrimitive;
FuzzerInjectionPoint(6);
v0[v4] = f1;
FuzzerInjectionPoint(7);
const t6 = this.Intl.Locale;
FuzzerInjectionPoint(8);
const v8 = new t6(v0);
FuzzerInjectionPoint(9);
v8.minimize(v4, Symbol, v8, f1);
FuzzerInjectionPoint(10);