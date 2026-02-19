
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(3);
    return v5 ** v5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(8);
        const t7 = this.e;
FuzzerInjectionPoint(9);
        t7();
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
    }

    e = f0;

}
FuzzerInjectionPoint(14);
const v14 = new C8();
FuzzerInjectionPoint(15);
new C8(C8, v14);