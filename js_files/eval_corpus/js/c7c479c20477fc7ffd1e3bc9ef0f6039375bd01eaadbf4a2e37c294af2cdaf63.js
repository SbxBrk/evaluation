
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -4294967295;
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        let v5 = arguments;
FuzzerInjectionPoint(5);
        ({"b":v5,"callee":v5,"length":v5,...v5} = v5);
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    const v7 = v1 >= v1;
FuzzerInjectionPoint(10);
    v7 && v7;
FuzzerInjectionPoint(11);
    v1--;
FuzzerInjectionPoint(12);
    function f10(a11) {
FuzzerInjectionPoint(13);
        return f0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(16);
        f10 * v1;
FuzzerInjectionPoint(17);
        return v7;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);