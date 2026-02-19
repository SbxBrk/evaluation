
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775808,-4];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    Math.acos(Math);
FuzzerInjectionPoint(4);
    let v5;
FuzzerInjectionPoint(5);
    try { v5 = Math.tanh(v0); } catch (e) {}
FuzzerInjectionPoint(6);
    v5--;
FuzzerInjectionPoint(7);
    const v8 = Math.expm1(-1024);
FuzzerInjectionPoint(8);
    v8 === v8;
FuzzerInjectionPoint(9);
    return v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v11 = f1(v0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v11);
FuzzerInjectionPoint(15);