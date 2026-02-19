
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(3);
        const t2 = [BigUint64Array];
FuzzerInjectionPoint(4);
        t2[8] = undefined;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v9 = f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(f1, v9, v9);
FuzzerInjectionPoint(12);