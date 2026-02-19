
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2.isPrototypeOf(a2);
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    [f5,Map,[[Map]],~/0s4L/usy,Map];
FuzzerInjectionPoint(9);
    return {};
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f1(C0);
FuzzerInjectionPoint(12);
class C14 {

    constructor(a16, a17) {
FuzzerInjectionPoint(14);
        this.e(a16);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
    }

    e = f1;

}
FuzzerInjectionPoint(19);
new C14(v13);
FuzzerInjectionPoint(20);
new C14(C0);