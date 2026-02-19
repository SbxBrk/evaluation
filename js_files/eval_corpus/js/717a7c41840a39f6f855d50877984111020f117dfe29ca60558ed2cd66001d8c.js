
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return { 536870889: a3, h: a3 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f1(f1, 886.4785370675431);
FuzzerInjectionPoint(5);
f1(v6, f1, v6);
FuzzerInjectionPoint(6);