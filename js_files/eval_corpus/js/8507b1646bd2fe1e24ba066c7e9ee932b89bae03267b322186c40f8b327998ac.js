
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Map {

}
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v7 = a5.constructor;
FuzzerInjectionPoint(5);
    try { v7(v7, v7, -14); } catch (e) {}
FuzzerInjectionPoint(6);
    const v10 = {

        get f() {
FuzzerInjectionPoint(8);
            return a5;
FuzzerInjectionPoint(9);
        },

        ...v7,

    };
FuzzerInjectionPoint(12);
    return v7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(16);
        this.e(a14);
FuzzerInjectionPoint(17);
        f4(this);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
        f4(this);
FuzzerInjectionPoint(20);
    }

    e = f4;

}
FuzzerInjectionPoint(23);
new C11(2, C3);