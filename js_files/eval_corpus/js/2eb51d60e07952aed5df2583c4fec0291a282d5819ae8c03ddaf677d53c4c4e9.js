
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a4 ?? a4;
FuzzerInjectionPoint(5);
    a3[16] = a3;
FuzzerInjectionPoint(6);
    return a4 ?? a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(39759);
FuzzerInjectionPoint(9);
f2(C1);
FuzzerInjectionPoint(10);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
        f2(this);
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C9();