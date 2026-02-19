
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    const v8 = Math.log2([536870912,4] >> 45324);
FuzzerInjectionPoint(3);
    const v9 = v8 >>> v8;
FuzzerInjectionPoint(4);
    const v10 = [v8,v8,v9];
FuzzerInjectionPoint(5);
    try { WeakSet(9223372036854775807, ...-537409990, v8, ...v10); } catch (e) {}
FuzzerInjectionPoint(6);
    %VerifyType(v9);
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
const v13 = f3();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(12);
v13();
FuzzerInjectionPoint(13);