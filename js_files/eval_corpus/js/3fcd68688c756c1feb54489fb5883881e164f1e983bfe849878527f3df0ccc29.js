
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = a3.toString(a3).substring(2);
FuzzerInjectionPoint(3);
    v6.codePointAt(v6);
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C8 {

    e = f2;

    constructor(a10, a11) {
FuzzerInjectionPoint(9);
        this.e(5.7944614681133935);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
new C8();