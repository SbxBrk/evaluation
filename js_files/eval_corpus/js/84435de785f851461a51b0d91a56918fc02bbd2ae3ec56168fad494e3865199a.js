
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5(a6) {
FuzzerInjectionPoint(2);
    const v7 = a6 - a6;
FuzzerInjectionPoint(3);
    const v8 = v7 - v7;
FuzzerInjectionPoint(4);
    const v9 = {

        3: a6,

        ..."eTr",

        g: "pop",

        h: -65535,

        f: "pop",

        b: "bigint",

        [0.1819282717371149]: v8,

    };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(17);
f5();