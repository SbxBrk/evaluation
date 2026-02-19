
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i7 = 0, i8 = 10; i7 < i8; i7++) {
FuzzerInjectionPoint(3);
        const v16 = [i7];
FuzzerInjectionPoint(4);
        Reflect.apply(("m").charCodeAt, "0A", v16);
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return a2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
        f0(C19, a22);
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v24 = new C19(f0, f0);
FuzzerInjectionPoint(15);
new C19(v24, v24);