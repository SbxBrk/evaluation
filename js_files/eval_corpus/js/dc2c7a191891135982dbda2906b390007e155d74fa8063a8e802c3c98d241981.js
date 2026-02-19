
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = Array();
FuzzerInjectionPoint(3);
    v4[103] = 3;
FuzzerInjectionPoint(4);
    const v5 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(5);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
        const v10 = { b: v5 };
FuzzerInjectionPoint(7);
        return Array;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { v4.forEach(undefined); } catch (e) {}
FuzzerInjectionPoint(10);
    return undefined;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);