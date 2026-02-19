
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ({ 257: f0 })[257];
FuzzerInjectionPoint(3);
    v2.prototype = v2;
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f3() {
FuzzerInjectionPoint(7);
    new f0();
FuzzerInjectionPoint(8);
    const v6 = 1n <= 1n;
FuzzerInjectionPoint(9);
    class C7 {

    }
FuzzerInjectionPoint(11);
    try { C7(v6); } catch (e) {}
FuzzerInjectionPoint(12);
    return v6;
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