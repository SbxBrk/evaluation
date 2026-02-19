
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = new SharedArrayBuffer(862);
FuzzerInjectionPoint(3);
    const v7 = new DataView(v5);
FuzzerInjectionPoint(4);
    Array(v7.getUint8()).findIndex(Array);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(8);
        const t7 = this.e;
FuzzerInjectionPoint(9);
        const v18 = this.e(a15, t7());
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
        f0(this, v18);
FuzzerInjectionPoint(12);
    }

    e = f0;

}
FuzzerInjectionPoint(15);
new C12();