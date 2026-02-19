
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a5.propertyIsEnumerable();
FuzzerInjectionPoint(5);
    a5[16];
FuzzerInjectionPoint(6);
    return { [5703]: -128 };
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f3(C2, C2);
FuzzerInjectionPoint(9);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(11);
        this.e(a12, this);
FuzzerInjectionPoint(12);
        f3(this, v9);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
    }

    e = f3;

}
FuzzerInjectionPoint(17);
new C10(C2, 5703);
FuzzerInjectionPoint(18);
new C10();