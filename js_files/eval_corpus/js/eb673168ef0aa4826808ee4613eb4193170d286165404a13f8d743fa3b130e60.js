
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f10(a11) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v12 = f10.length;
FuzzerInjectionPoint(5);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v17 = Array(v12);
FuzzerInjectionPoint(8);
    class C18 {

        constructor(a20, a21) {
FuzzerInjectionPoint(10);
            v17["getUTCHours"]("getUTCHours", f13);
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C24 extends f0 {

}
FuzzerInjectionPoint(16);
new C24();
FuzzerInjectionPoint(17);
new C24();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();