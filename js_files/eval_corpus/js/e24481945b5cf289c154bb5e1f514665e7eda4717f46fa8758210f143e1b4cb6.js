
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-2.0,0.06486430644501728];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v4 = v1[v3];
FuzzerInjectionPoint(5);
        const v5 = [];
FuzzerInjectionPoint(6);
        v5.push(-35683n);
FuzzerInjectionPoint(7);
        try { v5.forEach(v4); } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);