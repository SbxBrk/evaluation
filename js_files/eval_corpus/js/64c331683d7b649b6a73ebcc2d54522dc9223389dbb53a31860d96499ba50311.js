
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5) {
FuzzerInjectionPoint(2);
    const v7 = ["function",-2147483649n,{},11n,8n];
FuzzerInjectionPoint(3);
    v7.flat();
FuzzerInjectionPoint(4);
    const v9 = v7[4];
FuzzerInjectionPoint(5);
    v9 == v9;
FuzzerInjectionPoint(6);
    return -2147483649n;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
f4(f4);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(11);
f4(-2147483649n);
FuzzerInjectionPoint(12);