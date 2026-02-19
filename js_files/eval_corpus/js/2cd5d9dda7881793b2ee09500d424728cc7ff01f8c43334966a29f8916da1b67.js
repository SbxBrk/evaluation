
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = /abc?/musg;
FuzzerInjectionPoint(4);
const v2 = /W/dsgi;
FuzzerInjectionPoint(5);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    const v7 = a5.flags;
FuzzerInjectionPoint(8);
    v7.fixed();
FuzzerInjectionPoint(9);
    v7 == v7;
FuzzerInjectionPoint(10);
    const v10 = { 105: a5 };
FuzzerInjectionPoint(11);
    v10.a = v10;
FuzzerInjectionPoint(12);
    v10.constructor;
FuzzerInjectionPoint(13);
    function F12(a14, a15, a16) {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v17 = new F12();
FuzzerInjectionPoint(17);
    v17.constructor;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f4(v2);
FuzzerInjectionPoint(20);
f4(v1);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(22);
f4(v3);