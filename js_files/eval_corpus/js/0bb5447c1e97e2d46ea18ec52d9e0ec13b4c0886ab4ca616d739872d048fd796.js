
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return 255;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Map.valueOf = f3;
FuzzerInjectionPoint(5);
const v8 = constructor(constructor, Map, 255, Map).Intl;
FuzzerInjectionPoint(6);
const t5 = v8.NumberFormat;
FuzzerInjectionPoint(7);
t5(v8, v8).formatRangeToParts("35198", Map);
FuzzerInjectionPoint(8);