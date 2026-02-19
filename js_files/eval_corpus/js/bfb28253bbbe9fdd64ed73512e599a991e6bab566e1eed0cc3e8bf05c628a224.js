
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
/W/dsgi;
FuzzerInjectionPoint(3);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = ({})[105];
FuzzerInjectionPoint(6);
    function F9(a11, a12, a13) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { F9.call("-2"); } catch (e) {}
FuzzerInjectionPoint(10);
    F9.constructor;
FuzzerInjectionPoint(11);
    v8 ?? v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v17 = v1.__proto__;
FuzzerInjectionPoint(14);
f4(v17, f4);
FuzzerInjectionPoint(15);
f4(v17, f4);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(17);
f4(v3, v1);
FuzzerInjectionPoint(18);