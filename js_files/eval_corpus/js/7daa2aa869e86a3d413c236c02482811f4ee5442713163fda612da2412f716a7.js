
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
function F3(a5) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
        const v10 = [55201,6];
FuzzerInjectionPoint(9);
        function F11(a13, a14, a15, a16) {
FuzzerInjectionPoint(10);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
            this.a = a13;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v17 = new F11(v2, a5, f6, a9);
FuzzerInjectionPoint(14);
        const v19 = ([v10,f6,v10,v17])[3];
FuzzerInjectionPoint(15);
        for (const v20 in v19) {
FuzzerInjectionPoint(16);
            a5.hasOwnProperty(v20);
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        return v19;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f6(F0, a5, f6);
FuzzerInjectionPoint(21);
    f6();
FuzzerInjectionPoint(22);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(23);
    f6();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
new F3(v2);
FuzzerInjectionPoint(26);