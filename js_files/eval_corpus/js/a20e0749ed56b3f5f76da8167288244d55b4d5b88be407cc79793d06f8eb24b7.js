
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1000000000000.0;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    v1 &&= 1.6731417345375554e+308;
FuzzerInjectionPoint(4);
    /Qh[xyz]\p{Nd}/musgy;
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(8);
v7.next = f2;
FuzzerInjectionPoint(9);
function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f8(f8, v1, f2, 1.6731417345375554e+308);
FuzzerInjectionPoint(13);
function f14() {
FuzzerInjectionPoint(14);
    Math[Symbol.iterator] = f8;
FuzzerInjectionPoint(15);
    try { Math.exp(-5.918996314904348, ...v13, ...Math); } catch (e) {}
FuzzerInjectionPoint(16);
    return v1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f14();
FuzzerInjectionPoint(19);
f14();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(21);
f14();
FuzzerInjectionPoint(22);