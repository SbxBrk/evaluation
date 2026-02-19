
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(2393);
FuzzerInjectionPoint(2);
const v3 = v2.reverse();
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    const v9 = new Map();
FuzzerInjectionPoint(5);
    v9.has(11405);
FuzzerInjectionPoint(6);
    return a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(11);
        this.e();
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
    }

    e = f5;

}
FuzzerInjectionPoint(16);
new C12(Int8Array, v3);
FuzzerInjectionPoint(17);
new C12(2393, v3);