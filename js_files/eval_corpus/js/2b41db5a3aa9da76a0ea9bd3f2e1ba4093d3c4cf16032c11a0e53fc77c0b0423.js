
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = ([536870912,4])[7];
FuzzerInjectionPoint(3);
    const v4 = [162419025,-5978,-4294967296];
FuzzerInjectionPoint(4);
    try { v4.findLast(..."toString", ...v3); } catch (e) {}
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
const v7 = f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
v7();
FuzzerInjectionPoint(11);