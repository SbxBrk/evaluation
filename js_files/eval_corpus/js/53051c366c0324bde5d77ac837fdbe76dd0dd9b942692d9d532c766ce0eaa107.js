
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = Array(103);
FuzzerInjectionPoint(3);
    v3[103] = -0.0;
FuzzerInjectionPoint(4);
    const v5 = v3[7];
FuzzerInjectionPoint(5);
    class C6 {

    }
FuzzerInjectionPoint(7);
    function f7() {
FuzzerInjectionPoint(8);
        [C6];
FuzzerInjectionPoint(9);
        return f7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v9 = {};
FuzzerInjectionPoint(12);
    function f10(a11, a12) {
FuzzerInjectionPoint(13);
        return v9;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    v5 ?? v5;
FuzzerInjectionPoint(16);
    return v5;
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