
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-9223372036854775808n & 2n;
FuzzerInjectionPoint(2);
const v3 = /abc?/musg;
FuzzerInjectionPoint(3);
const v4 = /W/dsgi;
FuzzerInjectionPoint(4);
const v5 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    let v9;
FuzzerInjectionPoint(7);
    try { v9 = a8(); } catch (e) {}
FuzzerInjectionPoint(8);
    const v10 = a7.flags;
FuzzerInjectionPoint(9);
    v10 == v10;
FuzzerInjectionPoint(10);
    return v9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(v4);
FuzzerInjectionPoint(13);
f6(v3);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(15);
f6(v5);
FuzzerInjectionPoint(16);