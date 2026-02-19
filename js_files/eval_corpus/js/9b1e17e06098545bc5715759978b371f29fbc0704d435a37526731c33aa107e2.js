
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = SharedArrayBuffer.setUTCMilliseconds(); } catch (e) {}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    (typeof a4)[8];
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(8);
v8.next = f2;
FuzzerInjectionPoint(9);
function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = f9();
FuzzerInjectionPoint(13);
function f15() {
FuzzerInjectionPoint(14);
    Math.tan(v1);
FuzzerInjectionPoint(15);
    Math[Symbol.iterator] = f9;
FuzzerInjectionPoint(16);
    try { Math.exp(-5.918996314904348, ...v14, ...Math); } catch (e) {}
FuzzerInjectionPoint(17);
    return f9;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f15();
FuzzerInjectionPoint(20);
f15();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(22);
f15();
FuzzerInjectionPoint(23);