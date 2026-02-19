
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const v3 = v2.NumberFormat;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return true;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v3, "useGrouping", { get: f4, set: f5 });
FuzzerInjectionPoint(10);
const v7 = v3(v3, v3);
FuzzerInjectionPoint(11);
v7.resolvedOptions(v7, v2, v7, true, true);
FuzzerInjectionPoint(12);