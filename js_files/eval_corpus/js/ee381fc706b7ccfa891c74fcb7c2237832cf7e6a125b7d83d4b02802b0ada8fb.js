
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.6405319602933918,NaN,-535055.9386198472,0.7714972101244434];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (const v3 of v0) {
FuzzerInjectionPoint(4);
        ([,v3])[1].constructor;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(11);
v7();
FuzzerInjectionPoint(12);