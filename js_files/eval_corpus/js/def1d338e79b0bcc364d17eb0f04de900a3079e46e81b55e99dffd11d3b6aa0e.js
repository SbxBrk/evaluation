
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return a5[2147483647];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(7);
        this.e(a10, v1);
FuzzerInjectionPoint(8);
        this.e(a9, this);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
    }

    e = f3;

}
FuzzerInjectionPoint(13);
const v13 = new C7(v1, -567.5584921661057);
FuzzerInjectionPoint(14);
v13.e(-567.5584921661057, Uint16Array);