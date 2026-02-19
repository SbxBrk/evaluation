
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [16];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = new Int16Array(v0);
FuzzerInjectionPoint(6);
    for (const v7 of v6) {
FuzzerInjectionPoint(7);
        const v8 = v7 * v7;
FuzzerInjectionPoint(8);
        v8 * v8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1, f1(), v0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);