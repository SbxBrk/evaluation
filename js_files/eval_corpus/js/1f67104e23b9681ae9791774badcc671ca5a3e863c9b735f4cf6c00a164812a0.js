
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    class C4 extends Map {

    }
FuzzerInjectionPoint(4);
    const v5 = new C4();
FuzzerInjectionPoint(5);
    v5.keys();
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        this.e(this.e());
FuzzerInjectionPoint(13);
        f1();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    }

    e = f1;

}
FuzzerInjectionPoint(18);
const v16 = new C9(f1, C9);
FuzzerInjectionPoint(19);
v16.e(f1, Map, v16);