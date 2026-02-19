
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = (13n).constructor;
FuzzerInjectionPoint(3);
    let v5;
FuzzerInjectionPoint(4);
    try { v5 = v4.asUintN(0.23565749399053815, 0.23565749399053815); } catch (e) {}
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
        f0(C6);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C6(C6, f0);
FuzzerInjectionPoint(14);
new C6();