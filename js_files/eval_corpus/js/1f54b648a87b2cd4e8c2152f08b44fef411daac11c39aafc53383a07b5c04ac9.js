
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(F3, "useGrouping", { writable: true, configurable: true, enumerable: true, value: 0 });
FuzzerInjectionPoint(5);
const v6 = this.Intl;
FuzzerInjectionPoint(6);
const t5 = v6.NumberFormat;
FuzzerInjectionPoint(7);
t5(v6, F3).formatRange(-9.056531579504318e+307, 0.4515700633992382);
FuzzerInjectionPoint(8);