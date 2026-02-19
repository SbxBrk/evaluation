
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        return a7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f9(a10) {
FuzzerInjectionPoint(9);
        a10 >>> a10;
FuzzerInjectionPoint(10);
        return a7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v12 = [-4.0,f8];
FuzzerInjectionPoint(13);
    try { v12.some(f9); } catch (e) {}
FuzzerInjectionPoint(14);
    const v15 = new Map(a7);
FuzzerInjectionPoint(15);
    v15.entries().every(F0);
FuzzerInjectionPoint(16);
    ([65536]).pop();
FuzzerInjectionPoint(17);
    return Map;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);
f6();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(22);
f6();
FuzzerInjectionPoint(23);