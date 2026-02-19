
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
function* f3(a4, a5, a6) {
FuzzerInjectionPoint(7);
    const v7 = F0();
FuzzerInjectionPoint(8);
    function f8(a9, a10) {
FuzzerInjectionPoint(9);
        return f8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    yield* v7;
FuzzerInjectionPoint(12);
    return C2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(F0, f3, F0);