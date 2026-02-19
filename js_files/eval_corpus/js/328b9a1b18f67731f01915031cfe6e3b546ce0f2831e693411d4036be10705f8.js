
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(5);
        f0[a7] = f0;
FuzzerInjectionPoint(6);
        Math.asinh();
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C4();
FuzzerInjectionPoint(10);
for (const v30 in "toTimeString") {
FuzzerInjectionPoint(11);
    function F31(a33, a34, a35) {
FuzzerInjectionPoint(12);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        this.f = v30;
FuzzerInjectionPoint(14);
        this.b = 9;
FuzzerInjectionPoint(15);
        new Float64Array(257);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    new F31();
FuzzerInjectionPoint(18);
    new F31();
FuzzerInjectionPoint(19);
}