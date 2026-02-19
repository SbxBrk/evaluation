
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { this.constructor(); } catch (e) {}
FuzzerInjectionPoint(4);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
        const v9 = [55201,6];
FuzzerInjectionPoint(6);
        function F10(a12, a13, a14, a15) {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            this.a = a12;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v16 = new F10(f5, f5, a6, F10);
FuzzerInjectionPoint(11);
        for (const v19 in ([v9,f5,v9,v16])[3]) {
FuzzerInjectionPoint(12);
            a3.hasOwnProperty(v19);
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return F1;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f5(this, f5, f5());
FuzzerInjectionPoint(17);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(18);
    f5();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F1("bigint");
FuzzerInjectionPoint(21);