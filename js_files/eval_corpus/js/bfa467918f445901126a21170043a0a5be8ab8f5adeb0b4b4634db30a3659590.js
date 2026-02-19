
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    [536870912,4];
FuzzerInjectionPoint(3);
    Math.sqrt();
FuzzerInjectionPoint(4);
    try { Math(); } catch (e) {}
FuzzerInjectionPoint(5);
    let v7 = Math.expm1(-4294967295);
FuzzerInjectionPoint(6);
    v7 >>> v7;
FuzzerInjectionPoint(7);
    v7++;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
const v11 = f1();
FuzzerInjectionPoint(11);
v11 ?? v11;
FuzzerInjectionPoint(12);
v11 ?? v11;
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);