
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = ["vy","vy","vy","vy"];
FuzzerInjectionPoint(3);
    const v5 = new Proxy(v2, {});
FuzzerInjectionPoint(4);
    v5.push("vy");
FuzzerInjectionPoint(5);
    return "vy";
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);