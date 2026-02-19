
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return "source";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F4(a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F4[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
const v11 = ["cs","cs"];
FuzzerInjectionPoint(9);
Reflect.apply(("-16").localeCompare, F4, v11);
FuzzerInjectionPoint(10);