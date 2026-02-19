
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2.isPrototypeOf(a2);
FuzzerInjectionPoint(5);
    const v5 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(6);
    v5[1] = v5;
FuzzerInjectionPoint(7);
    v5.includes(-16887n, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(8);
    return {};
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f1(C0);
FuzzerInjectionPoint(11);
class C11 {

    constructor(a13, a14) {
FuzzerInjectionPoint(13);
        this.e(a13);
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    }

    e = f1;

}
FuzzerInjectionPoint(18);
new C11(v10);
FuzzerInjectionPoint(19);
new C11(C0);