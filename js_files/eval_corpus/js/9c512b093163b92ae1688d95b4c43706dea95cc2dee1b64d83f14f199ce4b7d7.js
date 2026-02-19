
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2.isPrototypeOf(a2);
FuzzerInjectionPoint(5);
    ([2323,-65537,-65536,-12,-3]).pop();
FuzzerInjectionPoint(6);
    return C0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(C0);
FuzzerInjectionPoint(9);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(11);
        this.e(C8);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    }

    e = f1;

}
FuzzerInjectionPoint(16);
const v13 = new C8();
FuzzerInjectionPoint(17);
new C8(C8, v13);