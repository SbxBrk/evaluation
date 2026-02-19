
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 104;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v3 = new Int16Array(v1, v1, v1);
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    v3[6] = v0;
FuzzerInjectionPoint(6);
    return a5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
        const v11 = f4(this).constructor;
FuzzerInjectionPoint(12);
        try { new v11(); } catch (e) {}
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C6();