
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2.__proto__;
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(C0);
FuzzerInjectionPoint(8);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(10);
        f1(this);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
        f1(this);
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C6();