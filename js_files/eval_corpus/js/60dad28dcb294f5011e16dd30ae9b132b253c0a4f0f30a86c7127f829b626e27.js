
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v6 = constructor().Intl.Collator;
FuzzerInjectionPoint(3);
    return v6(1347059901, v6, v6);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2();
FuzzerInjectionPoint(6);
new Int8Array(1347059901);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);