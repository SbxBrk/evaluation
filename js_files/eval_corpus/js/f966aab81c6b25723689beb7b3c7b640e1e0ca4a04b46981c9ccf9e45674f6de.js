
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 2966;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    Object.defineProperty(Int16Array, a9, { writable: true, get: f2, set: f3 });
FuzzerInjectionPoint(9);
    return "setPrototypeOf" + 2966;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Math[Symbol.iterator] = f8;
FuzzerInjectionPoint(12);
const v14 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(13);
function f15() {
FuzzerInjectionPoint(14);
    let v17;
FuzzerInjectionPoint(15);
    try { v17 = Math.exp(-5.918996314904348, ...v14, ...Math); } catch (e) {}
FuzzerInjectionPoint(16);
    return v17;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f15();
FuzzerInjectionPoint(19);
f15();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(21);
f15();
FuzzerInjectionPoint(22);