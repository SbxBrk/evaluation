
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = `
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/mdvsg;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    v2.charAt();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f5(a6, a7) {
FuzzerInjectionPoint(9);
    new F0();
FuzzerInjectionPoint(10);
    return f5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f5();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(v9(F0, v9));
FuzzerInjectionPoint(14);
f5(F0, v9);
FuzzerInjectionPoint(15);