
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [5.0] = 5.0;

    m(a3) {
FuzzerInjectionPoint(4);
        function f4(a5, a6) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v7 = {};
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    ([536870912,4])[1];
FuzzerInjectionPoint(11);
    function f11() {
FuzzerInjectionPoint(12);
        Math.abs(-5.918996314904348);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f11();
FuzzerInjectionPoint(15);
    f11();
FuzzerInjectionPoint(16);
    const v22 = {

        m(a18, a19, a20) {
FuzzerInjectionPoint(18);
            a20();
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    try { v22.m(); } catch (e) {}
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f8();
FuzzerInjectionPoint(24);
f8();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(26);
f8();