
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Array(a3);
FuzzerInjectionPoint(3);
    v6[103] = -1000.0;
FuzzerInjectionPoint(4);
    const v8 = Array();
FuzzerInjectionPoint(5);
    v8[2] = 9007199254740992;
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
        v8[v9];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { v6.forEach(a4); } catch (e) {}
FuzzerInjectionPoint(10);
    return 9007199254740992;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1, f1, f1);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);