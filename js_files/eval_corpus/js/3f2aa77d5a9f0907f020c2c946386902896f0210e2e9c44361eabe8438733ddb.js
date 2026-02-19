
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
const v6 = f1(f1, f1, v0, v0);
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v10 = Math.abs(-5.918996314904348);
FuzzerInjectionPoint(8);
    const v11 = v10 & v10;
FuzzerInjectionPoint(9);
    let v12;
FuzzerInjectionPoint(10);
    try { v12 = Math.exp(-5.918996314904348, ...v6, ...v10, v11); } catch (e) {}
FuzzerInjectionPoint(11);
    v0[v12];
FuzzerInjectionPoint(12);
    return [Math];
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);