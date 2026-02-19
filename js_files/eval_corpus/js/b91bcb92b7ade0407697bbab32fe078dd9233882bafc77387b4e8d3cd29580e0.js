
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2098;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    const v6 = { maxByteLength: v1, f: a5 };
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(-4294967295);
FuzzerInjectionPoint(8);
f4(257);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);