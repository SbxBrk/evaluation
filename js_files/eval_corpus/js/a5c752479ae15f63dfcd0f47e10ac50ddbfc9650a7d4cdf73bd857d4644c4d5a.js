
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 25; v6++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    a4[16] = a4;
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(C2);
FuzzerInjectionPoint(10);
f3(C2);
FuzzerInjectionPoint(11);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(13);
        f3(this);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C10(C2, f3);
FuzzerInjectionPoint(18);
new C10();