
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    const v4 = {
FuzzerInjectionPoint(3);
        get a() {
FuzzerInjectionPoint(4);
            \`e${0.01916964444945002}bigint\`;
FuzzerInjectionPoint(5);
            return 0.01916964444945002;
FuzzerInjectionPoint(6);
        },
FuzzerInjectionPoint(7);
    };
FuzzerInjectionPoint(8);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
const v7 = new Set();
FuzzerInjectionPoint(11);
v7.add(v0);
FuzzerInjectionPoint(12);