
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = a2 == a2;
FuzzerInjectionPoint(5);
    a3.propertyIsEnumerable(f1, a2);
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(C0, C0);
FuzzerInjectionPoint(9);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(11);
        this.e(a9, this);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    }

    e = f1;

}
FuzzerInjectionPoint(16);
const v12 = new C7(C0);
FuzzerInjectionPoint(17);
new C7(v12, v12);