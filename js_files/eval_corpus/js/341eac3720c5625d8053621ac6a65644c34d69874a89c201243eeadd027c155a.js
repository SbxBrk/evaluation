
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        function F2() {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        new F2();
FuzzerInjectionPoint(7);
        /(\p{Script=Greek})/ui;
FuzzerInjectionPoint(8);
        Array();
FuzzerInjectionPoint(9);
        const v8 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(10);
        [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(11);
        function f10(a11, a12) {
FuzzerInjectionPoint(12);
            const v13 = { 3: v8 };
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f10();
FuzzerInjectionPoint(15);
        f10();
FuzzerInjectionPoint(16);
        (127n).trimEnd();
FuzzerInjectionPoint(17);
    } catch(e17) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);