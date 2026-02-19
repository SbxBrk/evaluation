
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
let v1 = 268435441n;
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    v1 |= 12n;
FuzzerInjectionPoint(6);
    const v5 = new Map();
FuzzerInjectionPoint(7);
    f0(f0, ...v5, ...v5);
FuzzerInjectionPoint(8);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
const t12 = f3();
FuzzerInjectionPoint(15);
t12();
FuzzerInjectionPoint(16);