
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v6 = a3.flags;
FuzzerInjectionPoint(5);
    const v7 = /abc?/musg;
FuzzerInjectionPoint(6);
    const v8 = v7.constructor;
FuzzerInjectionPoint(7);
    try { v8(Date, v6); } catch (e) {}
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(v0);
FuzzerInjectionPoint(11);
f2(v1);
FuzzerInjectionPoint(12);