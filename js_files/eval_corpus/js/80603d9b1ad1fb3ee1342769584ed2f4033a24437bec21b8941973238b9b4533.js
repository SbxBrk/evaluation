
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new ArrayBuffer(a1);
FuzzerInjectionPoint(3);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(4);
    let v7;
FuzzerInjectionPoint(5);
    try { v7 = v6.setBigInt64(a1, a1); } catch (e) {}
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(constructor, constructor().Intl.ListFormat.supportedLocalesOf());
FuzzerInjectionPoint(12);