
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return a3;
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
    const v13 = Array(Array().find(f5));
FuzzerInjectionPoint(11);
    v13[103] = v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(f2, f5);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
f5(798851530, f2, 798851530);