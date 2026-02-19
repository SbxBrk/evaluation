
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        for (const v6 in "function") {
FuzzerInjectionPoint(4);
            v6 == v6;
FuzzerInjectionPoint(5);
            "string" + ("0").__proto__;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const t8 = f4(f4);
FuzzerInjectionPoint(10);
    t8();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);