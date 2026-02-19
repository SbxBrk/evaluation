
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v6 = constructor().Intl.DateTimeFormat;
FuzzerInjectionPoint(3);
    v6();
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
new Int8Array(1347059901);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);