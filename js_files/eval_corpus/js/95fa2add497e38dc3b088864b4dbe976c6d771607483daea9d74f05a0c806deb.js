
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.values("all");
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        const v5 = [0.47449828759740453];
FuzzerInjectionPoint(5);
        function f6(a7, a8) {
FuzzerInjectionPoint(6);
            const v9 = { __proto__: v5 };
FuzzerInjectionPoint(7);
            v9[105];
FuzzerInjectionPoint(8);
            return v9;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f6();
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);