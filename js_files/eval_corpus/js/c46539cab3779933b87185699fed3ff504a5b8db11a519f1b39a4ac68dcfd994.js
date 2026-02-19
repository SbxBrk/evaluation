
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = {

        get a() {
FuzzerInjectionPoint(4);
            arguments.e = arguments;
FuzzerInjectionPoint(5);
            return arguments;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return ({ ...v4 }).a;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
f0(f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();