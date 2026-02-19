
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F1();
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C8 extends f7 {

    }
FuzzerInjectionPoint(10);
    const v9 = new C8();
FuzzerInjectionPoint(11);
    const t10 = v3.constructor;
FuzzerInjectionPoint(12);
    const v11 = new t10();
FuzzerInjectionPoint(13);
    (3).constructor;
FuzzerInjectionPoint(14);
    C8.constructor;
FuzzerInjectionPoint(15);
    v11.constructor;
FuzzerInjectionPoint(16);
    v9.constructor;
FuzzerInjectionPoint(17);
    return F1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v16 = f4();
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(22);
f4(v16, f4);