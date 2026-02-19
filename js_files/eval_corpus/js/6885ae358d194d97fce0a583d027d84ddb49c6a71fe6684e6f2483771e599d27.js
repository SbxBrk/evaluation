
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = BigInt.asIntN(16, BigInt); } catch (e) {}
FuzzerInjectionPoint(4);
    v4 >> Uint8Array;
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f2();
FuzzerInjectionPoint(8);
v6();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
v6();
FuzzerInjectionPoint(11);