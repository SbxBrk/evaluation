
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = ("O").endsWith(a2);
FuzzerInjectionPoint(3);
    try { v4.codePointAt(); } catch (e) {}
FuzzerInjectionPoint(4);
    return a1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
        f0(a9, a9);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v11 = new C6(C6, C6);
FuzzerInjectionPoint(13);
const v12 = v11.constructor;
FuzzerInjectionPoint(14);
new v12();
FuzzerInjectionPoint(15);
new v12();