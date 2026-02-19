
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return BigUint64Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v4;
FuzzerInjectionPoint(6);
    try { v4 = new f3(); } catch (e) {}
FuzzerInjectionPoint(7);
    try { new v4(f3, f3, f3); } catch (e) {}
FuzzerInjectionPoint(8);
    return f3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(f1(f1));
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);