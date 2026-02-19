
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = new SharedArrayBuffer(862);
FuzzerInjectionPoint(3);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(4);
    return v7.getUint8(a2, v7.getInt32());
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(8);
        this.e();
FuzzerInjectionPoint(9);
        const v15 = this.e;
FuzzerInjectionPoint(10);
        v15();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
        f0(v15, a12);
FuzzerInjectionPoint(13);
    }

    e = f0;

}
FuzzerInjectionPoint(16);
new C10();