
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    C0 ^ Math.asin(Math);
FuzzerInjectionPoint(5);
    return a2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(10);
        const t9 = this.e;
FuzzerInjectionPoint(11);
        t9();
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    }

    e = f1;

}
FuzzerInjectionPoint(16);
const v14 = new C8();
FuzzerInjectionPoint(17);
new C8(v14, C8);