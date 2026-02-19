
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1.0];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [536870912,4];
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        let v4 = undefined;
FuzzerInjectionPoint(6);
        v4 = v1;
FuzzerInjectionPoint(7);
    } catch(e5) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new Array();
FuzzerInjectionPoint(10);
    v3[7];
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
function f11() {
FuzzerInjectionPoint(17);
    function f12(a13) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f14(a15, a16, a17) {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    class C18 {

        constructor(a20, a21) {
FuzzerInjectionPoint(23);
        }

    }
FuzzerInjectionPoint(25);
}