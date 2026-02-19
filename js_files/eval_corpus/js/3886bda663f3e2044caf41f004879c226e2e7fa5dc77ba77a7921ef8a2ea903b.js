
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = 2147483648;
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
        v5 += "H" >>> 257;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(10);
        const v11 = this.e();
FuzzerInjectionPoint(11);
        this.e();
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
        f2(v11, C7);
FuzzerInjectionPoint(14);
    }

    e = f2;

}
FuzzerInjectionPoint(17);
new C7(257, C7);