
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function F3() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        const v6 = new BigUint64Array(this, a2, a2);
FuzzerInjectionPoint(5);
        v6[0] = v6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    new F3();
FuzzerInjectionPoint(8);
    return F3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(12);
        this.e();
FuzzerInjectionPoint(13);
        this.e();
FuzzerInjectionPoint(14);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
        f0();
FuzzerInjectionPoint(16);
    }

    e = f0;

}
FuzzerInjectionPoint(19);
new C8(f0, C8);