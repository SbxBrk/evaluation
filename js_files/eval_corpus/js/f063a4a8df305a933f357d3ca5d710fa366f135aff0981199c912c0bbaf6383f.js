
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 256;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Symbol.toString = f1;
FuzzerInjectionPoint(5);
const t4 = constructor(f1, constructor, f1, f1).Intl.DateTimeFormat;
FuzzerInjectionPoint(6);
t4().format(Symbol);
FuzzerInjectionPoint(7);