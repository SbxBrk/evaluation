
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        return { 3735770665: -663532.7850352083 };
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f5();
FuzzerInjectionPoint(8);
    const v10 = 65536n === 65536n;
FuzzerInjectionPoint(9);
    function f11() {
FuzzerInjectionPoint(10);
        return { b: v10 };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    a3.isPrototypeOf(a3);
FuzzerInjectionPoint(13);
    return a4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v14 = f2(C1);
FuzzerInjectionPoint(16);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(18);
        this.e(BigUint64Array);
FuzzerInjectionPoint(19);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
    }

    e = f2;

}
FuzzerInjectionPoint(23);
new C15(v14, C15);
FuzzerInjectionPoint(24);
new C15();