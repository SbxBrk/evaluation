
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 536870887;
FuzzerInjectionPoint(4);
    this.d = 536870887;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = new F1();
FuzzerInjectionPoint(7);
for (const v5 in v4) {
FuzzerInjectionPoint(8);
    function f6() {
FuzzerInjectionPoint(9);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(10);
            v7 + "su";
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return f6;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
    f6();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);