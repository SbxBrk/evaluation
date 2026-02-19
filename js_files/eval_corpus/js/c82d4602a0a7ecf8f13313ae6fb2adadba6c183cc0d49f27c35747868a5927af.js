
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [[]];
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = a5?.includes;
FuzzerInjectionPoint(4);
    try { v6(); } catch (e) {}
FuzzerInjectionPoint(5);
    const v8 = v2[0];
FuzzerInjectionPoint(6);
    v2[1];
FuzzerInjectionPoint(7);
    v8.includes();
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(null, v2);
FuzzerInjectionPoint(11);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(13);
        this.e();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
        f3();
FuzzerInjectionPoint(16);
    }

    e = f3;

}
FuzzerInjectionPoint(19);
new C12(C12, f3);