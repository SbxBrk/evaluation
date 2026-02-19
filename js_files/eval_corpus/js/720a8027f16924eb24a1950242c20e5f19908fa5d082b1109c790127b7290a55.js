
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [WeakRef];
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    let v6;
FuzzerInjectionPoint(7);
    try { v6 = a4.map(a4, v2, f3, a4); } catch (e) {}
FuzzerInjectionPoint(8);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
        const v11 = { [WeakRef]: f1 };
FuzzerInjectionPoint(10);
        return a9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f7(v6, v6, v6);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(16);
        this.e(v2);
FuzzerInjectionPoint(17);
        this.e(a15);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
        f3(v2, f3);
FuzzerInjectionPoint(20);
    }

    e = f3;

}
FuzzerInjectionPoint(23);
new C13(v2);