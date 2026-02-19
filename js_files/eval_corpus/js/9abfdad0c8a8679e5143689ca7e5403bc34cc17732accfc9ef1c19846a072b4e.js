
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function F3(a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function f7(a8) {
FuzzerInjectionPoint(5);
            arguments[0];
FuzzerInjectionPoint(6);
            const v12 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(7);
            v12.apply(v12, arguments);
FuzzerInjectionPoint(8);
            return a2;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        function f15() {
FuzzerInjectionPoint(12);
            return a2;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        class C16 {

        }
FuzzerInjectionPoint(16);
        C16.toString = f15;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    new F3();
FuzzerInjectionPoint(19);
    const v18 = new F3();
FuzzerInjectionPoint(20);
    return v18;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v19 = f0();
FuzzerInjectionPoint(23);
f0(v19, f0);
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0(v19, v19);