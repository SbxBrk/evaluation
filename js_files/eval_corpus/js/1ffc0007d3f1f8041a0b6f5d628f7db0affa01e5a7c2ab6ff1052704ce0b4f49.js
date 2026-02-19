
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();
FuzzerInjectionPoint(2);
const v3 = v2.Intl;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    return "0o5";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
v3[v8] = f4;
FuzzerInjectionPoint(8);
const t7 = v3.NumberFormat;
FuzzerInjectionPoint(9);
t7(v2, v8).formatRangeToParts(9n, v3);
FuzzerInjectionPoint(10);