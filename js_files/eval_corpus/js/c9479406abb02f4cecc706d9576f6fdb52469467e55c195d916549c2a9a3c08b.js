
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            a10.caller = a10;
FuzzerInjectionPoint(6);
            const v12 = Array(a8);
FuzzerInjectionPoint(7);
            v12[103] = -1000.0;
FuzzerInjectionPoint(8);
            try { v12.forEach(a10); } catch (e) {}
FuzzerInjectionPoint(9);
            return F0;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f7(f7, f7, f7);
FuzzerInjectionPoint(12);
        return F0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f5();
FuzzerInjectionPoint(15);
    f5();
FuzzerInjectionPoint(16);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(17);
    f5();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v18 = new F0(F0, F0, F0);
FuzzerInjectionPoint(20);
new F0(v18, F0, F0);
FuzzerInjectionPoint(21);