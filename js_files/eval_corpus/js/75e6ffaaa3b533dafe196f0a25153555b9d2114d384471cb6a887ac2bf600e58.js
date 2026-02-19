
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v8 = Math.sign(a5 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v9 = v8 - v8;
FuzzerInjectionPoint(4);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v11 = ("f")[-1];
FuzzerInjectionPoint(7);
    const v12 = v9 & v11;
FuzzerInjectionPoint(8);
    Math.length = 0;
FuzzerInjectionPoint(9);
    v12 - v11;
FuzzerInjectionPoint(10);
    return a5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(Int32Array, Int32Array, "f");
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2("f", "f", "f");
FuzzerInjectionPoint(16);