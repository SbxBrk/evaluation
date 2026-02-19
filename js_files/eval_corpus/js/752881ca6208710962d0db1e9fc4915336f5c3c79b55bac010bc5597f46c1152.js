
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    `valueOf${{}}n${-7.346159308238405}-8`;
FuzzerInjectionPoint(6);
    async function f12(a13, a14) {
FuzzerInjectionPoint(7);
        return await (a14 instanceof F0);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f12(F0, f12);
FuzzerInjectionPoint(10);
    return -7.346159308238405;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(f6, F0, f6());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);