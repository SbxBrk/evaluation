
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(F1, "useGrouping", { writable: true, configurable: true, enumerable: true, value: 0 });
FuzzerInjectionPoint(5);
const v4 = this.Intl;
FuzzerInjectionPoint(6);
const t5 = v4.NumberFormat;
FuzzerInjectionPoint(7);
t5(v4, F1);
FuzzerInjectionPoint(8);