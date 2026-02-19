
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -4294967295;
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        let v7 = arguments;
FuzzerInjectionPoint(5);
        ({"b":v7,"callee":v7,"length":v7,...v7} = v7);
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4(9007199254740990, -1, -1, f4);
FuzzerInjectionPoint(9);
    v1 >= v1;
FuzzerInjectionPoint(10);
    v1--;
FuzzerInjectionPoint(11);
    function f11(a12) {
FuzzerInjectionPoint(12);
        return -1;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(15);
        f11 * v1;
FuzzerInjectionPoint(16);
        return a15;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f11;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);