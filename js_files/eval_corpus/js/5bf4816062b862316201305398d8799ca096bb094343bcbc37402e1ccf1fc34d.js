
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return C1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
        try { a7(a7, 798851530, C1); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Array().find(f5);
FuzzerInjectionPoint(11);
    const t9 = Array();
FuzzerInjectionPoint(12);
    t9[103] = -0.0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5(f2, f5);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5(C1, 798851530, C1);