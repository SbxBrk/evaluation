
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = 1.821795989686298e+307;
FuzzerInjectionPoint(3);
    class C4 {

        static {
FuzzerInjectionPoint(5);
            --v3;
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f0();
FuzzerInjectionPoint(11);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(13);
        const t12 = this.e;
FuzzerInjectionPoint(14);
        t12(C8, this);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
    }

    e = f0;

}
FuzzerInjectionPoint(19);
const v14 = new C8();
FuzzerInjectionPoint(20);
v14.e(v14, v7, C8, v14, f0);