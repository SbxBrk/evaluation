
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /(\2)(\1)/mdvsg;

    function f5(a6) {

        v4.test(a6);

        return a6;

    }

    f5(v4);

    f5(f0);

    %OptimizeFunctionOnNextCall(f5);

    f5();

    return f0;

}

f0();

f0();