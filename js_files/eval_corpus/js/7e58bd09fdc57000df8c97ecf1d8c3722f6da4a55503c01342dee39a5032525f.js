
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (-1).__proto__;
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    a4[16] = a4;
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(10);
        const t9 = this.e;
FuzzerInjectionPoint(11);
        t9(v1);
FuzzerInjectionPoint(12);
        this.e(a8);
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
new C6(C2);