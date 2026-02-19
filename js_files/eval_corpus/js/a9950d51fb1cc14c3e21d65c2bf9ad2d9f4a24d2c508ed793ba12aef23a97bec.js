
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        const v7 = this.console;
FuzzerInjectionPoint(5);
        v7.trace(v7, v7, v7, f2);
FuzzerInjectionPoint(6);
        function f9(a10) {
FuzzerInjectionPoint(7);
            const t6 = "pop";
FuzzerInjectionPoint(8);
            t6[3] ^= "W";
FuzzerInjectionPoint(9);
            return a10;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return f9(f9(f9));
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
    f5();
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
    f5();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v1.toString = f2;
FuzzerInjectionPoint(19);
class C18 extends Set {

    [v1] = v1;

}