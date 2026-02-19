
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        let v8 = 0;
FuzzerInjectionPoint(4);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
            v8++;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function F10() {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        function f12(a13) {
FuzzerInjectionPoint(11);
            return F10;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        function f14() {
FuzzerInjectionPoint(14);
            return f12;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return f14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f4(f0, f0, a1);
FuzzerInjectionPoint(19);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return a3;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);