
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = {};
FuzzerInjectionPoint(5);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v11 = a7 >>> a7;
FuzzerInjectionPoint(8);
    v11 >>> v11;
FuzzerInjectionPoint(9);
    if (!a9) {
FuzzerInjectionPoint(10);
        arguments[256];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f15() {
FuzzerInjectionPoint(14);
    const v17 = new F5(257, 12, "p");
FuzzerInjectionPoint(15);
    const v18 = v17.constructor;
FuzzerInjectionPoint(16);
    try { new v18(v2, F5, F5, F0); } catch (e) {}
FuzzerInjectionPoint(17);
    return f15;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v20 = f15();
FuzzerInjectionPoint(20);
f15();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(v20);
FuzzerInjectionPoint(22);
v20();
FuzzerInjectionPoint(23);