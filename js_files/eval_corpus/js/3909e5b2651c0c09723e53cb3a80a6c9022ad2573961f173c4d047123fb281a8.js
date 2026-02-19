
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [113777007,268435441,16,-15336];
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new F1();
FuzzerInjectionPoint(6);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    v5[1037085126] = a9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F6(F6, v0);
FuzzerInjectionPoint(11);
JSON.parse(JSON.stringify(v5));
FuzzerInjectionPoint(12);