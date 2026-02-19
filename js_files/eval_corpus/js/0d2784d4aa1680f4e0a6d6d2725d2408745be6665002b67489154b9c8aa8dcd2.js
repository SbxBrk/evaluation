
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2 % a2;
FuzzerInjectionPoint(3);
    return a1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    const v9 = Symbol.iterator;
FuzzerInjectionPoint(7);
    let v10;
FuzzerInjectionPoint(8);
    try { v10 = f0(a5, v9); } catch (e) {}
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f4();
FuzzerInjectionPoint(12);
f4(f4, v11, f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
f4(f0, f4, v11);
FuzzerInjectionPoint(15);