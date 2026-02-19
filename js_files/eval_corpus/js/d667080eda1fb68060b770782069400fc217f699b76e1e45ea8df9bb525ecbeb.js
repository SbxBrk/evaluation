
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = BigInt.asIntN(16, BigInt); } catch (e) {}
FuzzerInjectionPoint(4);
    const v5 = v4 >> Uint8Array;
FuzzerInjectionPoint(5);
    v5 != v5;
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f2();
FuzzerInjectionPoint(9);
v7();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
v7();
FuzzerInjectionPoint(12);