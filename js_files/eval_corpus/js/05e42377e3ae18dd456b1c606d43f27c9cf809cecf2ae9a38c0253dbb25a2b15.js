
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    try {

        f1(a2, 982, a3);

    } catch(e6) {

    }

    for (let i8 = 982, i9 = 10; i8--, (i9 % i8) / i8;) {

    }

    return a3;
FuzzerInjectionPoint(9);
}

const v17 = f1(f1, f1, 982);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(v17, v17, f1);