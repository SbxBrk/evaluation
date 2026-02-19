
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a5) {
FuzzerInjectionPoint(4);
            return /\1\2(a(?:\1(b\1\2))\2)\1/msiy;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    const v8 = `
FuzzerInjectionPoint(8);
        \`symbol${f0}m\`;
FuzzerInjectionPoint(9);
    `;
FuzzerInjectionPoint(10);
    eval(v8);
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
try { f0(); } catch (e) {}