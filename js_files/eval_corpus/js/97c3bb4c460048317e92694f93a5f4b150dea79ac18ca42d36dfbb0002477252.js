
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v1 = this;
FuzzerInjectionPoint(4);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
            const v9 = !v7 && v7;
FuzzerInjectionPoint(7);
            v1 = Date;
FuzzerInjectionPoint(8);
            v9 << v9;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f3;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3(v1, F0, f3());
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);
for (let i18 = -41383, i19 = 10; i19; i19--) {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);