
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [1073741823,-536870912,9,7,257,268435441,9];
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        const v7 = Math.cos(v4);
FuzzerInjectionPoint(5);
        v7 % v7;
FuzzerInjectionPoint(6);
        return v7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v9 = f5();
FuzzerInjectionPoint(9);
    function f11(a12) {
FuzzerInjectionPoint(10);
        return a12;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    arguments.valueOf = f11;
FuzzerInjectionPoint(13);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
        return v9;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f13.c = f13;
FuzzerInjectionPoint(17);
    return v4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v17 = f0();
FuzzerInjectionPoint(20);
const v18 = f0(v17, v17, f0);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0(v17, v18, v17);
FuzzerInjectionPoint(23);