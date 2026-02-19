
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
function f2(a3, a4) {
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        C1[C0] -= v5;
FuzzerInjectionPoint(8);
        const t7 = {};
FuzzerInjectionPoint(9);
        t7.b = a4;
FuzzerInjectionPoint(10);
        ("p").substr(a4);
FuzzerInjectionPoint(11);
        function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(12);
            return f9;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v14 = f2(f2, C0);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2(v14, C1);