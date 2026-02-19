
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f9(a10, a11) {
FuzzerInjectionPoint(4);
    return f9;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(7);
    try { a14(); } catch (e) {}
FuzzerInjectionPoint(8);
    const v18 = Array();
FuzzerInjectionPoint(9);
    try { v18.findIndex(); } catch (e) {}
FuzzerInjectionPoint(10);
    v18.find(f12);
FuzzerInjectionPoint(11);
    const t9 = Array();
FuzzerInjectionPoint(12);
    t9[103] = -0.0;
FuzzerInjectionPoint(13);
    return a14;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f12(f9, f12);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(17);
f12();
FuzzerInjectionPoint(18);