
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = SharedArrayBuffer.setUTCMilliseconds(); } catch (e) {}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    typeof a4 === "bigint";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = [1073741824,-1,-2147483649];
FuzzerInjectionPoint(7);
v9.next = f2;
FuzzerInjectionPoint(8);
function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(9);
    return v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = f10(SharedArrayBuffer, f10, SharedArrayBuffer, f2);
FuzzerInjectionPoint(12);
function f16() {
FuzzerInjectionPoint(13);
    Math.tan(v1);
FuzzerInjectionPoint(14);
    const v20 = Symbol.iterator;
FuzzerInjectionPoint(15);
    Math[v20] = f10;
FuzzerInjectionPoint(16);
    try { Math.exp(-5.918996314904348, ...v15, ...Math); } catch (e) {}
FuzzerInjectionPoint(17);
    return v20;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f16();
FuzzerInjectionPoint(20);
f16();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(22);
f16();
FuzzerInjectionPoint(23);