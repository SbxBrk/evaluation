
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13,1,4096,-1288958259,-4294967295,-4294967297,-17381];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try { a2.findIndex(); } catch (e) {}
FuzzerInjectionPoint(4);
    function f6(a7) {
FuzzerInjectionPoint(5);
        return a7 ^ a7;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6(f6);
FuzzerInjectionPoint(8);
    return f6();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(v0);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);