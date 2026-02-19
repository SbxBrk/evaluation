
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = /h[]i/usgy;
FuzzerInjectionPoint(5);
function F2(a4) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v6 = { 3: "64", 3947: v1, 2898: f0, 11: f0 };
FuzzerInjectionPoint(8);
    const v7 = { ...v6 };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F2();
FuzzerInjectionPoint(11);