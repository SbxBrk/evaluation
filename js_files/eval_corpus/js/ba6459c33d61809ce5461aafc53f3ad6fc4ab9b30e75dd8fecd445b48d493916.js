
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f1();
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    try { Math.exp(-5.918996314904348, ...v6, ...Math); } catch (e) {}
FuzzerInjectionPoint(8);
    Object.defineProperty(v0, "g", { configurable: true, set: f1 });
FuzzerInjectionPoint(9);
    return Math;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);