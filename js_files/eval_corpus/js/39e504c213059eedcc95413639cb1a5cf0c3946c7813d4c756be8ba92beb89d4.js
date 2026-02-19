
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("V").substring("V", Uint8ClampedArray);
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    return "search";
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
C4.toString = f5;
FuzzerInjectionPoint(8);
function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
F8.usage = C4;
FuzzerInjectionPoint(12);
v2.localeCompare(F8, F8, F8);