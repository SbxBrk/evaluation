
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    let v2 = 0;
FuzzerInjectionPoint(3);
    const t2 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(4);
    new t2();
FuzzerInjectionPoint(5);
    v2++;
FuzzerInjectionPoint(6);
    v2 < v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new Uint32Array(268435440);
FuzzerInjectionPoint(9);
function f13(a14) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);