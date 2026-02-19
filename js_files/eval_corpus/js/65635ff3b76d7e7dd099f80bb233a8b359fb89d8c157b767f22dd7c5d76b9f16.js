
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = this.Intl;
FuzzerInjectionPoint(2);
const v5 = v4.NumberFormat;
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return true;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v5, "useGrouping", { get: f6, set: f7 });
FuzzerInjectionPoint(10);
v5(v5, v5).formatRange(9, 3645);
FuzzerInjectionPoint(11);