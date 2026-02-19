
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = new Uint8Array(v0);
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4[16];
FuzzerInjectionPoint(5);
    a4[16] = a4;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(10);
        this.e(v0);
FuzzerInjectionPoint(11);
        this.e(a9);
FuzzerInjectionPoint(12);
        f3(this);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
        f3(this);
FuzzerInjectionPoint(15);
    }

    e = f3;

}
FuzzerInjectionPoint(18);
new C7(v2);