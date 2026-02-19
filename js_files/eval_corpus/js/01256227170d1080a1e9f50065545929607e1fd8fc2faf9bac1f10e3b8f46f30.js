
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = constructor(constructor, Int8Array);
FuzzerInjectionPoint(3);
    const v5 = v4.Intl;
FuzzerInjectionPoint(4);
    v5.NumberFormat(constructor, v4, v5, v5, f2);
FuzzerInjectionPoint(5);
    return constructor;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
new Int8Array(1347059901);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);