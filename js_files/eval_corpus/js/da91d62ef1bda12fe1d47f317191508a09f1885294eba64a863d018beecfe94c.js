
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends Map {

}
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    const t6 = a5.constructor;
FuzzerInjectionPoint(8);
    return t6();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(Map);
FuzzerInjectionPoint(11);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(13);
        try { this.e(this); } catch (e) {}
FuzzerInjectionPoint(14);
        this.constructor = f1;
FuzzerInjectionPoint(15);
        a13.constructor = f1;
FuzzerInjectionPoint(16);
        this.e(a13);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
        f4(this);
FuzzerInjectionPoint(19);
    }

    e = f4;

}
FuzzerInjectionPoint(22);
new C10(9223372036854775807, C3);