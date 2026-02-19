
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 256;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v6 = new Map(a4);
FuzzerInjectionPoint(5);
    const v7 = v6.get(v0);
FuzzerInjectionPoint(6);
    return v7 ?? v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        this.e();
FuzzerInjectionPoint(11);
        this.e();
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
    }

    e = f2;

}
FuzzerInjectionPoint(16);
const v15 = new C9(v0, v1);
FuzzerInjectionPoint(17);
const t16 = v15.constructor;
FuzzerInjectionPoint(18);
new t16();