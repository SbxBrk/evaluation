
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /[MUa*?]/mudsy;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return -1.7976931348623157e+308;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const t5 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(7);
const v10 = new t5();
FuzzerInjectionPoint(8);
v10.select(v1);
FuzzerInjectionPoint(9);