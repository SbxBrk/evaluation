
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        const v5 = Math.acosh(129);
FuzzerInjectionPoint(5);
        v5 >> v5;
FuzzerInjectionPoint(6);
        return this;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
    function f9(a10, a11) {
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
        f3();
FuzzerInjectionPoint(12);
        return a11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    v8.toString = f9;
FuzzerInjectionPoint(15);
    class C13 extends Set {

        [v8] = v8;

    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F0();
FuzzerInjectionPoint(20);
new F0();
FuzzerInjectionPoint(21);
gc();