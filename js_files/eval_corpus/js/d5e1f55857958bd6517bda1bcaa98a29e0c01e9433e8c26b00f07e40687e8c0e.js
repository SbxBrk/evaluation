
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741823,-536870912,9,7,257,268435441,9];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Math.cos(v0);
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        return v0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    [127,127,f5];
FuzzerInjectionPoint(10);
    function f8() {
FuzzerInjectionPoint(11);
        return v0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f8();
FuzzerInjectionPoint(14);
    function f10() {
FuzzerInjectionPoint(15);
        return f10;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f11() {
FuzzerInjectionPoint(18);
        return f11;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return v0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);