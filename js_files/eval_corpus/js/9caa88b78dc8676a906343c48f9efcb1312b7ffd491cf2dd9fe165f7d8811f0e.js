
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [13,1,4096,-1288958259,-4294967295,-4294967297,-17381];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try { a3.find(a3, a3, a3, v0, f1); } catch (e) {}
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        a7.filter();
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { f6(a2); } catch (e) {}
FuzzerInjectionPoint(9);
    return f6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(v0, v0);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);