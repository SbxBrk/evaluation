
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    a3[16] = C0;
FuzzerInjectionPoint(6);
    a4.toString = f2;
FuzzerInjectionPoint(7);
    return {};
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v6 = f2(C0, v1);
FuzzerInjectionPoint(10);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(12);
        this.e(a9, this);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(C7);
FuzzerInjectionPoint(14);
    }

    e = f2;

}
FuzzerInjectionPoint(17);
new C7(f2);
FuzzerInjectionPoint(18);
new C7(v1);
FuzzerInjectionPoint(19);
new C7(v6);