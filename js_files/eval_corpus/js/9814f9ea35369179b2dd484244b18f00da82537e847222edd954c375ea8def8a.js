
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [65536];
FuzzerInjectionPoint(3);
    [-1155678228,-2070504762,-2147483647,5,2147483649,457089697];
FuzzerInjectionPoint(4);
    [-1073741824,16,-4294967296];
FuzzerInjectionPoint(5);
    v3 < "function";
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
const v8 = f1("function");
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(v8);
FuzzerInjectionPoint(12);