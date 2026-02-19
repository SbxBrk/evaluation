
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    return ~a9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f6(C0, f6, C0);
FuzzerInjectionPoint(10);
const v12 = f6();
FuzzerInjectionPoint(11);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(12);
    a15--;
FuzzerInjectionPoint(13);
    class C18 {

    }
FuzzerInjectionPoint(15);
    const v20 = Math.log10(Math);
FuzzerInjectionPoint(16);
    function f21(a22, a23, a24) {
FuzzerInjectionPoint(17);
        -a24;
FuzzerInjectionPoint(18);
        return v11;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f21(C0, Math, F1);
FuzzerInjectionPoint(21);
    f21(f21, C18, v20);
FuzzerInjectionPoint(22);
    return a15;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f13(v12, v12);
FuzzerInjectionPoint(25);
const v29 = f13(f6, v11);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(27);
f13(v29, v11, v12);