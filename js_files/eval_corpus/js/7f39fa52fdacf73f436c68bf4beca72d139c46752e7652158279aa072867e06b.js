
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = [512,37798,1484294510,-6300,-10,-536870912,-61478,2147483648];
FuzzerInjectionPoint(4);
    v4.e = v0;
FuzzerInjectionPoint(5);
    const v5 = v4.e;
FuzzerInjectionPoint(6);
    const v7 = new Float32Array();
FuzzerInjectionPoint(7);
    v7[905] = v5;
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f1();
FuzzerInjectionPoint(11);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(13);
        this.e();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    }

    e = f1;

}
FuzzerInjectionPoint(18);
new C9(v8, v8);
FuzzerInjectionPoint(19);
new C9();