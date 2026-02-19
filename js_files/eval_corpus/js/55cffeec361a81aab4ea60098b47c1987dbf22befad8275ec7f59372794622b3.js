
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v1;
FuzzerInjectionPoint(4);
try { v1 = C0(); } catch (e) {}
FuzzerInjectionPoint(5);
const v2 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(6);
function f3() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v2.next = f3;
FuzzerInjectionPoint(9);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f4(C0, f3, f3, v1);
FuzzerInjectionPoint(13);
function f10() {
FuzzerInjectionPoint(14);
    Math.expm1(v1);
FuzzerInjectionPoint(15);
    Math[Symbol.iterator] = f4;
FuzzerInjectionPoint(16);
    let v16;
FuzzerInjectionPoint(17);
    try { v16 = Math.exp(-5.918996314904348, ...v9, ...Math); } catch (e) {}
FuzzerInjectionPoint(18);
    return v16;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f10();
FuzzerInjectionPoint(21);
f10();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(23);
f10();