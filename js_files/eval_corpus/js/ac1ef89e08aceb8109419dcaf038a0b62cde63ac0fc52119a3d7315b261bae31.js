
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (let i6 = 0, i7 = 10;

        (() => {
FuzzerInjectionPoint(7);
            new Int16Array();
FuzzerInjectionPoint(8);
            i6--;
FuzzerInjectionPoint(9);
            return i7;
FuzzerInjectionPoint(10);
        })();

        i7--) {
FuzzerInjectionPoint(12);
        f2.a = f2;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();