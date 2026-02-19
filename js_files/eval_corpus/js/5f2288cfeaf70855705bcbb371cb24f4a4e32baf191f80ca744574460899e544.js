
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v3 = `
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    v3.charAt(1485);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    new F1();
FuzzerInjectionPoint(10);
    return f6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f6();
FuzzerInjectionPoint(13);
v10(v10, v10);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
f6(1485, f6);
FuzzerInjectionPoint(16);