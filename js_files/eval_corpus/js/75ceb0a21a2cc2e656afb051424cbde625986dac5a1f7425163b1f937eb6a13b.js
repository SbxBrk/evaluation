
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2122;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    let v5 = 0;
FuzzerInjectionPoint(4);
    const v6 = v0--;
FuzzerInjectionPoint(5);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
        v6 * v5++;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(f1(v0, f1, v0), f1, v0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(f1, v0, f1);
FuzzerInjectionPoint(13);