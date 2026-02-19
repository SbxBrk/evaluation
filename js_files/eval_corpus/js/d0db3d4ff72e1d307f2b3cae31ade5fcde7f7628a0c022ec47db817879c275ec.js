
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v7 = f5.length;
FuzzerInjectionPoint(5);
    v7 / v7;
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v13 = Array(v7);
FuzzerInjectionPoint(9);
    try { v13.map(f5); } catch (e) {}
FuzzerInjectionPoint(10);
    class C15 {

        constructor(a17, a18) {
FuzzerInjectionPoint(12);
            v13["getUTCHours"]("getUTCHours", f9);
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
class C21 extends f0 {

}
FuzzerInjectionPoint(18);
new C21();
FuzzerInjectionPoint(19);
new C21();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();