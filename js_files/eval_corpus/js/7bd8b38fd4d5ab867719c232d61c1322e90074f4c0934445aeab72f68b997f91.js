
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return ("function").concat("function" ** 5, "ROka");
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1();
FuzzerInjectionPoint(5);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(7);
        const v14 = this.e;
FuzzerInjectionPoint(8);
        v14(a13, v14, a12, a12, a13);
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
    }

    e = f1;

}
FuzzerInjectionPoint(13);
const v16 = new C10(C10, 5);
FuzzerInjectionPoint(14);
new C10(v16, v16);