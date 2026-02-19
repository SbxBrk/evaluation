
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Int16Array.name;
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    try { a4.isPrototypeOf(); } catch (e) {}
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(C2);
FuzzerInjectionPoint(9);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(11);
        this.e(a10);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
    }

    e = f3;

}
FuzzerInjectionPoint(16);
new C8(v1);
FuzzerInjectionPoint(17);
new C8();