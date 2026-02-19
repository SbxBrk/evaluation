
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /abc?/musg;
FuzzerInjectionPoint(2);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    try { a5(f4, a6); } catch (e) {}
FuzzerInjectionPoint(5);
    a5.e = a5;
FuzzerInjectionPoint(6);
    const v8 = ("0").__proto__;
FuzzerInjectionPoint(7);
    const v9 = `
FuzzerInjectionPoint(8);
    `;
FuzzerInjectionPoint(9);
    function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(10);
        constructor(a13, v9);
FuzzerInjectionPoint(11);
        return "string";
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    "string" + v8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4(v2);
FuzzerInjectionPoint(16);
f4(v2);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(18);
f4(v3);
FuzzerInjectionPoint(19);