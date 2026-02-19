
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    return { [a2]: a4 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f1(Map);
FuzzerInjectionPoint(5);
for (const v8 in v7) {
FuzzerInjectionPoint(6);
    const t5 = f1(Map);
FuzzerInjectionPoint(7);
    t5.test = v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
gc({ execution: "async" });
FuzzerInjectionPoint(10);