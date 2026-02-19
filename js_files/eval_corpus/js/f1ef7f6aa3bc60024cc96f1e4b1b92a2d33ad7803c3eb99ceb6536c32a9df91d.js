
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
        const v10 = [55201,6];
FuzzerInjectionPoint(8);
        function F11(a13, a14, a15, a16) {
FuzzerInjectionPoint(9);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            this.a = a14;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v17 = new F11();
FuzzerInjectionPoint(13);
        for (const v20 in ([v10,f6,a5,v17])[3]) {
FuzzerInjectionPoint(14);
            (128).hasOwnProperty(v20);
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f6();
FuzzerInjectionPoint(18);
    f6();
FuzzerInjectionPoint(19);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(20);
    f6();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F3();
FuzzerInjectionPoint(23);