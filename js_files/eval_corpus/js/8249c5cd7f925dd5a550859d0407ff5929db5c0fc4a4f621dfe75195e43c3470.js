
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = new Int32Array(5);
FuzzerInjectionPoint(3);
    v5.includes(5, 5);
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(8);
        this.e();
FuzzerInjectionPoint(9);
    }

    e = f0;

}
FuzzerInjectionPoint(12);
new C7(C7, f0);