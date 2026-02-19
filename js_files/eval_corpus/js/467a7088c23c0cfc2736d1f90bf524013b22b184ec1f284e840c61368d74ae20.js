
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v8 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            const v6 = a4.charAt(7);
FuzzerInjectionPoint(5);
            a4.slice(Uint16Array);
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v8["p"]("p");
FuzzerInjectionPoint(10);
    return f2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v12 = f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(15);
v12();