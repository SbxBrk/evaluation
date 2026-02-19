
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(2);
const v5 = t0();
FuzzerInjectionPoint(3);
for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
    gc({});
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v5.formatRangeToParts(9, 9);
FuzzerInjectionPoint(7);