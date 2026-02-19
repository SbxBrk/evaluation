
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        const v7 = ~6;
FuzzerInjectionPoint(7);
        v7 + v7;
FuzzerInjectionPoint(8);
        function f9() {
FuzzerInjectionPoint(9);
            return f9;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return f9.toString();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f4(F0);
FuzzerInjectionPoint(14);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(15);
        const v16 = a14?.constructor;
FuzzerInjectionPoint(16);
        try { new v16(478); } catch (e) {}
FuzzerInjectionPoint(17);
        return f4;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f12(f12, f4, f12);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f3();
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(24);
f3();
FuzzerInjectionPoint(25);