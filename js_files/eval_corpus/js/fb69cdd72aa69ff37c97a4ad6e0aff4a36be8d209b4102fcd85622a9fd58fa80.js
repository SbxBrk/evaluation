
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc();
FuzzerInjectionPoint(2);
const v2 = /abc?/musg;
FuzzerInjectionPoint(3);
const v3 = /W/dsgi;
FuzzerInjectionPoint(4);
const v4 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    const v8 = a6.flags;
FuzzerInjectionPoint(7);
    v8.fixed();
FuzzerInjectionPoint(8);
    v8 == v8;
FuzzerInjectionPoint(9);
    const v11 = { 105: a6 };
FuzzerInjectionPoint(10);
    v11.a = v11;
FuzzerInjectionPoint(11);
    v11.constructor;
FuzzerInjectionPoint(12);
    function F13(a15, a16, a17) {
FuzzerInjectionPoint(13);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v18 = new F13();
FuzzerInjectionPoint(16);
    v18.constructor;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f5(v3);
FuzzerInjectionPoint(19);
f5(v2);
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(21);
f5(v4);
FuzzerInjectionPoint(22);