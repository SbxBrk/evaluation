
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = constructor();
FuzzerInjectionPoint(3);
    const v6 = v4.Intl.PluralRules;
FuzzerInjectionPoint(4);
    new v6(Int8Array, v6, v4, f2);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
new Int8Array(1347059901);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);