
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
        const v7 = {
FuzzerInjectionPoint(4);
            get a() {
FuzzerInjectionPoint(5);
                return \`e${0.01916964444945002}bigint\`;
FuzzerInjectionPoint(6);
            },
FuzzerInjectionPoint(7);
        };
FuzzerInjectionPoint(8);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
    `;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0, f0);
FuzzerInjectionPoint(16);