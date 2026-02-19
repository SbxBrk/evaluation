
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = Uint16Array.length;
FuzzerInjectionPoint(3);
    let v6 = v5 + v5;
FuzzerInjectionPoint(4);
    v6++;
FuzzerInjectionPoint(5);
    v6 + v6;
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f1(f1, f1, Uint16Array);
FuzzerInjectionPoint(9);
const v10 = f1(f1, f1, Uint16Array);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(v9, Uint16Array, v10);
FuzzerInjectionPoint(12);