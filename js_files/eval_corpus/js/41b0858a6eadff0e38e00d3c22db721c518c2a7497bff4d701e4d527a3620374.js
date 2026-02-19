
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
v0.next = f1;
FuzzerInjectionPoint(5);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f2(v0, f1, f1, f1);
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    Math[Symbol.iterator] = f2;
FuzzerInjectionPoint(11);
    let v13;
FuzzerInjectionPoint(12);
    try { v13 = Math.exp(-5.918996314904348, ...v7, ...Math); } catch (e) {}
FuzzerInjectionPoint(13);
    return v13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);