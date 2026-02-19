
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F1(a3, a4) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v7 = new Int32Array(3886);
FuzzerInjectionPoint(7);
    function f8(a9) {
FuzzerInjectionPoint(8);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(9);
            this.console.profile();
FuzzerInjectionPoint(10);
            return f8;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f10(a9, f10, f10);
FuzzerInjectionPoint(13);
        f0();
FuzzerInjectionPoint(14);
        f10();
FuzzerInjectionPoint(15);
        return f10;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    v7["every"](f8);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F1();
FuzzerInjectionPoint(20);