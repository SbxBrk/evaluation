
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [27100,3260,5];
FuzzerInjectionPoint(2);
const v2 = Array();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        return a5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    let v6;
FuzzerInjectionPoint(8);
    try { v6 = v2(); } catch (e) {}
FuzzerInjectionPoint(9);
    if (v0 == f3) {
FuzzerInjectionPoint(10);
        f3();
FuzzerInjectionPoint(11);
    } else {
FuzzerInjectionPoint(12);
        a = f4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    v6 ?? v6;
FuzzerInjectionPoint(15);
    return Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);