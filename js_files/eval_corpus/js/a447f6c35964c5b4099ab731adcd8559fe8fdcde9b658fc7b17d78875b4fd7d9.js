
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Symbol;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Symbol, "valueOf", { configurable: true, get: f1, set: f2 });
FuzzerInjectionPoint(8);
const t7 = constructor(constructor, constructor, f2).Intl.DateTimeFormat;
FuzzerInjectionPoint(9);
const v8 = t7();
FuzzerInjectionPoint(10);
try { v8.format(Symbol); } catch (e) {}
FuzzerInjectionPoint(11);