
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4.0,4.0,9.524326707163464,4.0];
FuzzerInjectionPoint(2);
class C2 extends Map {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        [v6];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    a4[16] = 10;
FuzzerInjectionPoint(9);
    return v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3(C2);
FuzzerInjectionPoint(12);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(14);
        this.e(v0);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
    }

    e = f3;

}
FuzzerInjectionPoint(19);
new C10();
FuzzerInjectionPoint(20);
new C10();