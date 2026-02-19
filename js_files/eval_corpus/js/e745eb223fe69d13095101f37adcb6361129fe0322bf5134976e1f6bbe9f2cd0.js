
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = { 105: a2 };
FuzzerInjectionPoint(4);
        function F5(a7, a8, a9) {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
            this(v4);
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return F5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v11 = f1(f0, f0);
FuzzerInjectionPoint(11);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(12);
        v11 || v11;
FuzzerInjectionPoint(13);
        return f1;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const t14 = "1073741823";
FuzzerInjectionPoint(16);
    delete t14.length;
FuzzerInjectionPoint(17);
    return f1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);