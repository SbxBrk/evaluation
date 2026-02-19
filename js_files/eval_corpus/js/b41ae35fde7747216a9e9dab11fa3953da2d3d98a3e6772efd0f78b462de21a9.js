
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f10() {
FuzzerInjectionPoint(4);
        Int8Array[1] = 10;
FuzzerInjectionPoint(5);
        1000 * Uint8Array;
FuzzerInjectionPoint(6);
        function f13() {
FuzzerInjectionPoint(7);
            const t6 = "f";
FuzzerInjectionPoint(8);
            t6[8] += -163530867;
FuzzerInjectionPoint(9);
            return 10;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f13();
FuzzerInjectionPoint(12);
        f13();
FuzzerInjectionPoint(13);
        return a7;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f10();
FuzzerInjectionPoint(16);
    f10();
FuzzerInjectionPoint(17);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(18);
    f10();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F4();
FuzzerInjectionPoint(21);