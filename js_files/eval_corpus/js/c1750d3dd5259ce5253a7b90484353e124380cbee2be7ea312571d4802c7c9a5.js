
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = -1.0 - -1.0;
FuzzerInjectionPoint(3);
    try { BigInt.asUintN(v2, -1.0); } catch (e) {}
FuzzerInjectionPoint(4);
    let v5 = 0;
FuzzerInjectionPoint(5);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
        const v7 = -(v5++);
FuzzerInjectionPoint(7);
        v7 >> v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f0();
FuzzerInjectionPoint(12);
v9();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
v9();
FuzzerInjectionPoint(15);