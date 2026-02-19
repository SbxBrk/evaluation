
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
function f2() {
FuzzerInjectionPoint(7);
    f0.prototype &= 14;
FuzzerInjectionPoint(8);
    return 14;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
        f2();
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C4();
FuzzerInjectionPoint(17);
new C4();