
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(3);
    const v7 = new Proxy(v5, {});
FuzzerInjectionPoint(4);
    v7.at(v7, a3, a3);
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = f1(Proxy, f1, Proxy);
FuzzerInjectionPoint(8);
const v10 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v9, v10, Proxy);
FuzzerInjectionPoint(11);