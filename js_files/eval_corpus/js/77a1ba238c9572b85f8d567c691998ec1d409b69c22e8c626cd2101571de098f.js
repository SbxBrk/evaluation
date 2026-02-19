
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    1148 + (`4294967295${true}1073741824`)[3763];
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = f1(f1, f1);
FuzzerInjectionPoint(6);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(8);
        const v13 = this.e;
FuzzerInjectionPoint(9);
        v13(a12, v13);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
    }

    e = f1;

}
FuzzerInjectionPoint(14);
const v15 = new C9(C9, 1148);
FuzzerInjectionPoint(15);
v8(v15, f1);