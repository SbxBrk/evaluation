
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        function f4() {
FuzzerInjectionPoint(4);
            return a3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v6 = f4.toString().constructor;
FuzzerInjectionPoint(7);
        v6.fromCharCode(134);
FuzzerInjectionPoint(8);
        return v6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v8 = f2();
FuzzerInjectionPoint(11);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(12);
        a11 ?? a11;
FuzzerInjectionPoint(13);
        f2 * 23588;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f9(f9, f2);
FuzzerInjectionPoint(16);
    return v8;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);