
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [];
FuzzerInjectionPoint(3);
    const v5 = [190150727,Map];
FuzzerInjectionPoint(4);
    try { v5(Map, ...v5, ...v5, ...v2); } catch (e) {}
FuzzerInjectionPoint(5);
    const v9 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(9);
    -v9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);