
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(3);
        function f4() {
FuzzerInjectionPoint(4);
            return f4;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f4.compile = v3;
FuzzerInjectionPoint(7);
        f4.compile = "symbol";
FuzzerInjectionPoint(8);
        v3 **= 523265216;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return "symbol";
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);