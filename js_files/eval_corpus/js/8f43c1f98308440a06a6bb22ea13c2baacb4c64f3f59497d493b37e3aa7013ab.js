
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = Symbol.toPrimitive;
FuzzerInjectionPoint(6);
v0[v4] = f1;
FuzzerInjectionPoint(7);
const v5 = [v0];
FuzzerInjectionPoint(8);
const t7 = constructor(v0, v0, v4, Symbol, Symbol).Intl.DurationFormat;
FuzzerInjectionPoint(9);
new t7(v5);
FuzzerInjectionPoint(10);