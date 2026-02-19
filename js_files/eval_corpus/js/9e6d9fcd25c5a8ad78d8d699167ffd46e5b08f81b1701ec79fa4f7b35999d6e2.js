
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775808,-4];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = a4 + a4;
FuzzerInjectionPoint(4);
    Number.isNaN(v5);
FuzzerInjectionPoint(5);
    const v10 = {

        [-4294967295](a9) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    Math.tanh(v0);
FuzzerInjectionPoint(10);
    ~Math.expm1(-1024);
FuzzerInjectionPoint(11);
    -Math.log10(65535);
FuzzerInjectionPoint(12);
    const v19 = Math.tan(-1024);
FuzzerInjectionPoint(13);
    v19 + v19;
FuzzerInjectionPoint(14);
    v5 << 1073741825;
FuzzerInjectionPoint(15);
    return v0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3(65535);
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();