
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        const v7 = Array(256);
FuzzerInjectionPoint(5);
        v7[159] = v0;
FuzzerInjectionPoint(6);
        v7.includes(Array);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(v0, f1);
FuzzerInjectionPoint(11);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(13);
        this.e();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    }

    e = f1;

}
FuzzerInjectionPoint(18);
const v15 = new C10();
FuzzerInjectionPoint(19);
new C10(f1, v15);