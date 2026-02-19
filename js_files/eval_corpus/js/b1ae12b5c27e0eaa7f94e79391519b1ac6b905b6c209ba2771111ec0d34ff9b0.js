
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [16];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = new Int16Array(v0);
FuzzerInjectionPoint(4);
    for (const v7 of v6) {
FuzzerInjectionPoint(5);
        const v8 = v7 / v7;
FuzzerInjectionPoint(6);
        v8 * v8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return Int16Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
const v11 = f1(f1, v0, v0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v11, v0, f1);
FuzzerInjectionPoint(14);