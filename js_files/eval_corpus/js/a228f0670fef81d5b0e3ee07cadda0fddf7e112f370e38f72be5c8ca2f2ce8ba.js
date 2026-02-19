
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Map {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = a4.constructor;
FuzzerInjectionPoint(5);
    try { v6(); } catch (e) {}
FuzzerInjectionPoint(6);
    const v9 = {

        get f() {
FuzzerInjectionPoint(8);
            return a5;
FuzzerInjectionPoint(9);
        },

        ...v6,

    };
FuzzerInjectionPoint(12);
    return Map;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(16);
        this.e(a13);
FuzzerInjectionPoint(17);
        f3(this);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
        f3(this);
FuzzerInjectionPoint(20);
    }

    e = f3;

}
FuzzerInjectionPoint(23);
new C10(9223372036854775807, C2);