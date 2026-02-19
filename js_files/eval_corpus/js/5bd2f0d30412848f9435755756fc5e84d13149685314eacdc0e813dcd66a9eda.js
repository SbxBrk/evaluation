
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    [{ 1073741825: -1.6992212676582271e+308 }];
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1, f1);
FuzzerInjectionPoint(6);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(8);
        const v12 = this.constructor;
FuzzerInjectionPoint(9);
        try { new v12(Int16Array, a11); } catch (e) {}
FuzzerInjectionPoint(10);
        this.e();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
    }

    e = f1;

}
FuzzerInjectionPoint(15);
new C8(C8, Int16Array);