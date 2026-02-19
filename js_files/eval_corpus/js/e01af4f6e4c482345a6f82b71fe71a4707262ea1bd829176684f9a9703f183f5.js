
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    let v5 = 10;
FuzzerInjectionPoint(5);
    const v6 = ++v5;
FuzzerInjectionPoint(6);
    a3[16] = v6 % v6;
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = f2(C1);
FuzzerInjectionPoint(10);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(12);
        this.e(C1);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
    }

    e = f2;

}
FuzzerInjectionPoint(17);
const v14 = new C9(v8, C9);
FuzzerInjectionPoint(18);
new C9(v14, v8);