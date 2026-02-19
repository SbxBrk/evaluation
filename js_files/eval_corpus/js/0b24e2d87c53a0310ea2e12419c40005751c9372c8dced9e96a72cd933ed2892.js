
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(1818770478);
FuzzerInjectionPoint(2);
const v4 = new Int16Array();
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    try { new a6(a8, v4, v4); } catch (e) {}
FuzzerInjectionPoint(5);
    a7.caller = a7;
FuzzerInjectionPoint(6);
    try { a8.toString(); } catch (e) {}
FuzzerInjectionPoint(7);
    Number.isInteger();
FuzzerInjectionPoint(8);
    return f5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v13 = f5(f5, f5, f5);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
f5(f5, v13);
FuzzerInjectionPoint(13);