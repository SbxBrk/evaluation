
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        a5.length = a5;
FuzzerInjectionPoint(4);
        a6 <= a6;
FuzzerInjectionPoint(5);
        a7 === a7;
FuzzerInjectionPoint(6);
        const v10 = a4 < a4;
FuzzerInjectionPoint(7);
        v10 && v10;
FuzzerInjectionPoint(8);
        return 15946;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let v12;
FuzzerInjectionPoint(11);
    try { v12 = f3(f3, f3, 16, 16); } catch (e) {}
FuzzerInjectionPoint(12);
    f3(15946, 16);
FuzzerInjectionPoint(13);
    return v12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);