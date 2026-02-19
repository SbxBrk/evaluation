
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = a2 >>> a2;
FuzzerInjectionPoint(3);
    const v8 = {

        [-4294967295](a5) {
FuzzerInjectionPoint(5);
        },

        set g(a7) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v8[65536] = v8;
FuzzerInjectionPoint(10);
    v8[65536] = v3;
FuzzerInjectionPoint(11);
    v8[65536] = v8;
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(-4294967295);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();