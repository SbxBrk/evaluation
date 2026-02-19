
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.toString = Symbol;
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    return a4.toString();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f3(C2);
FuzzerInjectionPoint(8);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(10);
        this.e(Int8Array);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
        f3(this);
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
new C8(C2, v7);