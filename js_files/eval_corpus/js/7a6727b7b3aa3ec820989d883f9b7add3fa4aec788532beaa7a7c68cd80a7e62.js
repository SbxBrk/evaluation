
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return C0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C5 extends f4 {

    }
FuzzerInjectionPoint(9);
    new C5(a3, C0);
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(15);
        const t14 = this.e;
FuzzerInjectionPoint(16);
        t14();
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
    }

    e = f1;

}
FuzzerInjectionPoint(21);
const v14 = new C8();
FuzzerInjectionPoint(22);
new C8(C0, v14);