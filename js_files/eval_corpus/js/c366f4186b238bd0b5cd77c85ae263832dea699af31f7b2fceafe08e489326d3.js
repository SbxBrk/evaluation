
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000000000.0;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    return v0 &&= a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(6);
v5.next = f1;
FuzzerInjectionPoint(7);
function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f6();
FuzzerInjectionPoint(11);
function f12() {
FuzzerInjectionPoint(12);
    Math[Symbol.iterator] = f6;
FuzzerInjectionPoint(13);
    let v17;
FuzzerInjectionPoint(14);
    try { v17 = Math.exp(-5.918996314904348, ...v11, ...Math); } catch (e) {}
FuzzerInjectionPoint(15);
    return v17;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f12();
FuzzerInjectionPoint(18);
f12();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(20);
f12();
FuzzerInjectionPoint(21);