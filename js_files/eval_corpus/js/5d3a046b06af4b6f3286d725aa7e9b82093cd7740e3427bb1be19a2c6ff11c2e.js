
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    let v6 = ~a5;
FuzzerInjectionPoint(3);
    v6--;
FuzzerInjectionPoint(4);
    ~Math.min(1542698282, v6);
FuzzerInjectionPoint(5);
    return 1542698282;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(1542698282, BigUint64Array, 1542698282);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);