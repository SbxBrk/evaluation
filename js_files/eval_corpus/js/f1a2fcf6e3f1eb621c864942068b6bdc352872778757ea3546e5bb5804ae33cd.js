
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /W/dsgi;
FuzzerInjectionPoint(3);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    a6.b = 3988;
FuzzerInjectionPoint(6);
    const v7 = a5.flags;
FuzzerInjectionPoint(7);
    const v8 = {};
FuzzerInjectionPoint(8);
    function F9(a11, a12, a13) {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
        this.f = a11;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v14 = new F9(v2, v7);
FuzzerInjectionPoint(13);
    const v15 = new F9(v7, v8, v14);
FuzzerInjectionPoint(14);
    v8.b = v15.f;
FuzzerInjectionPoint(15);
    return v1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4(v2, v2);
FuzzerInjectionPoint(18);
f4(v1, f4);
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(20);
f4(v3, v1);
FuzzerInjectionPoint(21);