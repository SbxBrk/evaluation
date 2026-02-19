
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = Array(Array);
FuzzerInjectionPoint(3);
    function f3(a4, a5) {
FuzzerInjectionPoint(4);
        const v6 = { __proto__: v2 };
FuzzerInjectionPoint(5);
        return Array;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v7 = f3 >= f3;
FuzzerInjectionPoint(8);
    const v8 = f3();
FuzzerInjectionPoint(9);
    try { v8.findLast(v7); } catch (e) {}
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);