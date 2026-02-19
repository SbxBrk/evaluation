
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [-9223372036854775808,-4];
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        Math.acos(Math);
FuzzerInjectionPoint(5);
        let v7;
FuzzerInjectionPoint(6);
        try { v7 = Math.tanh(v2); } catch (e) {}
FuzzerInjectionPoint(7);
        v7--;
FuzzerInjectionPoint(8);
        const v10 = Math.expm1(-1024);
FuzzerInjectionPoint(9);
        v10 === v10;
FuzzerInjectionPoint(10);
        return v2;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3(f3);
FuzzerInjectionPoint(13);
    f3(f3);
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
    f3();
FuzzerInjectionPoint(16);
    return f1;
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