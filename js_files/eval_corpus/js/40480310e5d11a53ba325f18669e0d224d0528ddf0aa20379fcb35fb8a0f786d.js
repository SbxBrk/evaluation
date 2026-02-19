
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v9 = v8 - v8;
FuzzerInjectionPoint(4);
    const v10 = a2 % v9;
FuzzerInjectionPoint(5);
    try { a4(v9); } catch (e) {}
FuzzerInjectionPoint(6);
    const v12 = Math.acos(v10);
FuzzerInjectionPoint(7);
    a2 < v12;
FuzzerInjectionPoint(8);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v12;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);