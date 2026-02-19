
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,1254692611,536870887,1,1024];
FuzzerInjectionPoint(2);
WeakSet[255] = WeakSet;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
        WeakSet[255][255];
FuzzerInjectionPoint(6);
        const v6 = v0 ? v0 : WeakSet;
FuzzerInjectionPoint(7);
        try { v6.filter(v6); } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);