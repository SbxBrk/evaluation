
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
    return a10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f12() {
FuzzerInjectionPoint(8);
    return f12;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(11);
    const v17 = a14 != a14;
FuzzerInjectionPoint(12);
    const v21 = {

        [a14](a19, a20) {
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    v21[10000] = "512";
FuzzerInjectionPoint(17);
    f7(v21, "number", a15, F2, a16, v17);
FuzzerInjectionPoint(18);
    return a14;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f13();
FuzzerInjectionPoint(21);
f13(f12);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(23);
f13();