
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
new Uint8ClampedArray(268435441);
FuzzerInjectionPoint(4);
function F4() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
        delete arguments[v10];
FuzzerInjectionPoint(10);
        try { a9(); } catch (e) {}
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return Uint8ClampedArray;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6(F4, F4, C1, f6);