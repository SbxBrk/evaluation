
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(4);
    return C0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C6 {

}
FuzzerInjectionPoint(8);
function f7(a8, a9) {
FuzzerInjectionPoint(9);
    return {};
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f7();
FuzzerInjectionPoint(12);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(14);
        a15.constructor.defineProperties(C0, f1);
FuzzerInjectionPoint(15);
        f1.e = this.e();
FuzzerInjectionPoint(16);
    }

    e = f7;

}
FuzzerInjectionPoint(19);
new C12(C6, v11);
FuzzerInjectionPoint(20);
new C12(v11, v11);