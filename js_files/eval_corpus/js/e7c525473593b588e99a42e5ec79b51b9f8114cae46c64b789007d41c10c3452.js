
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
            const v11 = ("55855").repeat(a2);
FuzzerInjectionPoint(7);
            v11.slice(v11);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v13 = { ...f5 };
FuzzerInjectionPoint(10);
        return C0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let v14;
FuzzerInjectionPoint(13);
    try { v14 = f5(f5, C0, C0); } catch (e) {}
FuzzerInjectionPoint(14);
    v14.c = v14;
FuzzerInjectionPoint(15);
    return a4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f1(C0, f1, f1);
FuzzerInjectionPoint(18);
f1(v15, v15, f1);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();