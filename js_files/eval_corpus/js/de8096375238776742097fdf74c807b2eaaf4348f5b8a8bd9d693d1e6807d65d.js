
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f1;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    undefined = f1;
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C5 extends Map {

}
FuzzerInjectionPoint(10);
function f6(a7, a8) {
FuzzerInjectionPoint(11);
    const t10 = a7.constructor;
FuzzerInjectionPoint(12);
    return t10();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(16);
        this.constructor = f0;
FuzzerInjectionPoint(17);
        a14.constructor = f0;
FuzzerInjectionPoint(18);
        this.e(a14);
FuzzerInjectionPoint(19);
        f6(this);
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(21);
        f6(this);
FuzzerInjectionPoint(22);
    }

    e = f6;

}
FuzzerInjectionPoint(25);
new C11(9223372036854775807, C5);