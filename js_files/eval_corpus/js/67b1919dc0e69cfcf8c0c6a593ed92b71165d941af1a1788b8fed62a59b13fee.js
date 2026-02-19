
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    for (let [v3,v4,v5] of "YI") {
FuzzerInjectionPoint(3);
        ("10466").__proto__;
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            return f2;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return "10466";
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);