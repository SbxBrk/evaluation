
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    return 8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C5 extends F0 {

}
FuzzerInjectionPoint(9);
function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(10);
    return { 1185: f3, ...a8, 1073741823: 8, 10000: F0 };
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(C5, f6(C5, f6()));