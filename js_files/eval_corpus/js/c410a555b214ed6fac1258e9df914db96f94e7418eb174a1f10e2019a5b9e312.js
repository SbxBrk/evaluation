
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        eval("sign");
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        let v6 = e5.stack;
FuzzerInjectionPoint(6);
        v6 += "";
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return "";
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);