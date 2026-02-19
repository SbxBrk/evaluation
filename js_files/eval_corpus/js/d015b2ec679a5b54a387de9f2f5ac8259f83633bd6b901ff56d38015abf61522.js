
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v5 = BigInt(255);
FuzzerInjectionPoint(3);
    let v6 = 45675n & v5;
FuzzerInjectionPoint(4);
    class C7 {

    }
FuzzerInjectionPoint(6);
    v6--;
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2(45675n);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();