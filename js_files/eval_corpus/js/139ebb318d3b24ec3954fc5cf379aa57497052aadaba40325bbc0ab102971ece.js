
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(2);
const v5 = Array();
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    function f9(a10) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(7);
        const v16 = f9 * 23588;
FuzzerInjectionPoint(8);
        v16 ** v16;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f11();
FuzzerInjectionPoint(11);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(12);
    class C20 {

        constructor(a22, a23) {
FuzzerInjectionPoint(14);
            (this / -15) % -15;
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    f9();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f7();
FuzzerInjectionPoint(20);
f7();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(22);
f7();