
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        \`4294967295${647512162n}1073741824\`;
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    eval();
FuzzerInjectionPoint(7);
    return eval;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0());
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);