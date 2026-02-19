
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `
FuzzerInjectionPoint(2);
    \`e${0.01916964444945002}bigint\`;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        const v5 = this.console;
FuzzerInjectionPoint(5);
        return v5.trace(this, v5);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3.call();
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
eval(v0);
FuzzerInjectionPoint(10);