
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v4 = 23588;
FuzzerInjectionPoint(6);
    let v5 = 10;
FuzzerInjectionPoint(7);
    for (; v5;) {
FuzzerInjectionPoint(8);
        ({"b":v4,"f":v5,"length":v4,} = "undefined");
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f2 || v4;
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);