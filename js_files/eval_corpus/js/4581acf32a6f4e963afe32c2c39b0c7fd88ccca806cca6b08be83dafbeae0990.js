
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        a7 >> a7;
FuzzerInjectionPoint(5);
        a7 - a7;
FuzzerInjectionPoint(6);
        return { a: -4294967295 };
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v11;
FuzzerInjectionPoint(9);
    try { v11 = v1(256); } catch (e) {}
FuzzerInjectionPoint(10);
    v11 ?? v11;
FuzzerInjectionPoint(11);
    f6(-163530867);
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
Date();
FuzzerInjectionPoint(19);