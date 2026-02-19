
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return Reflect.apply(a3.toString(a3, a4, a3, a3, a3).indexOf, 129, a3);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f2(C1);
FuzzerInjectionPoint(7);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(9);
        this.e(Int8Array);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
        f2(this);
FuzzerInjectionPoint(12);
    }

    e = f2;

}
FuzzerInjectionPoint(15);
new C11(C11, v10);