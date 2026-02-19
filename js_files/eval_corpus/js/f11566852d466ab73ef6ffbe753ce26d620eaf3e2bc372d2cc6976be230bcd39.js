
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = 6.319105272382501;
FuzzerInjectionPoint(3);
    v5++;
FuzzerInjectionPoint(4);
    const v9 = Math["max"](v5, 4.0);
FuzzerInjectionPoint(5);
    try { a3.o(v9); } catch (e) {}
FuzzerInjectionPoint(6);
    return a1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f0(f0);
FuzzerInjectionPoint(9);
v11();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
v11();
FuzzerInjectionPoint(12);