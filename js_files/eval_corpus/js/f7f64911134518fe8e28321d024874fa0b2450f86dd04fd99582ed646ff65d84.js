
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("NFKC")[1];
FuzzerInjectionPoint(2);
("function").normalize("NFKC");
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    a6 + a6;
FuzzerInjectionPoint(5);
    const v10 = {

        f: a6,

        [-4294967295](a9) {
FuzzerInjectionPoint(8);
        },

    };

    v10[357646032] = v10;
FuzzerInjectionPoint(11);
    v10.h = v10;
FuzzerInjectionPoint(12);
    v10[5] = v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5(-4294967295);
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(17);
f5();