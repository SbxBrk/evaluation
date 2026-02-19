
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    const v0 = [1429948797,-12965583,-1765297828,-1105113881,127];
FuzzerInjectionPoint(3);
    const v1 = [-256,1166923293,-16,12761,-9840,1073741824];
FuzzerInjectionPoint(4);
    function f2(a3, a4) {
FuzzerInjectionPoint(5);
        return { __proto__: a4 };
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2(v1, v0);
FuzzerInjectionPoint(8);
    function f7() {
FuzzerInjectionPoint(9);
        v0.push(~f2);
FuzzerInjectionPoint(10);
        return f7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(13);
    f7();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);