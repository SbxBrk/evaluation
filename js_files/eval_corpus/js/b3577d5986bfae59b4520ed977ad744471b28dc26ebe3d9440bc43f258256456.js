
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 226;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v8 = v0++;
FuzzerInjectionPoint(4);
    const v10 = (13219 >> v8) || v8;
FuzzerInjectionPoint(5);
    v10 + v10;
FuzzerInjectionPoint(6);
    const v12 = Math.clz32(-2.0);
FuzzerInjectionPoint(7);
    v12 >> v12;
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(v0, v0, f1.call());
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);