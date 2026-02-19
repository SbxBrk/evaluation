
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a2.toString(a2);
FuzzerInjectionPoint(3);
    return v4.substring(v4);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        this.e(5.7944614681133935);
FuzzerInjectionPoint(8);
    }

    e = f1;

}
FuzzerInjectionPoint(11);
new C6();