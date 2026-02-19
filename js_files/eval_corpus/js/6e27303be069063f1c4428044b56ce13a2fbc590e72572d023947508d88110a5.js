
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
new C0();
FuzzerInjectionPoint(4);
function F2(a4, a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F2.g = F2;
FuzzerInjectionPoint(8);
const v10 = new Int32Array();
FuzzerInjectionPoint(9);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(10);
    const v15 = a13?.constructor;
FuzzerInjectionPoint(11);
    let v16;
FuzzerInjectionPoint(12);
    try { v16 = new v15(); } catch (e) {}
FuzzerInjectionPoint(13);
    v16.d = v16;
FuzzerInjectionPoint(14);
    const v20 = {

        [Set](a18, a19) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return a13;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const t19 = f11(4, f11);
FuzzerInjectionPoint(21);
t19(Set, 9);
FuzzerInjectionPoint(22);
const v23 = f11(v10, v10);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(24);
f11(f11, v23);