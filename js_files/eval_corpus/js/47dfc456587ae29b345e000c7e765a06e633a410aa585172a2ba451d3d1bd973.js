
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 extends F0 {

}
FuzzerInjectionPoint(6);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(7);
    const v8 = 3690 >> C2;
FuzzerInjectionPoint(8);
    do {
FuzzerInjectionPoint(9);
        C2++;
FuzzerInjectionPoint(10);
    } while (v8 < 5)
FuzzerInjectionPoint(11);
    return C2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(f3, C2, f3(F0, F0, f3));
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();