
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = JSON.rawJSON(0);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    try { a4(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v8 = /9[\cA]/msg;
FuzzerInjectionPoint(5);
    try { v8.test(v2); } catch (e) {}
FuzzerInjectionPoint(6);
    return 0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);