
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = new Float32Array("symbol");
FuzzerInjectionPoint(3);
    for (const v5 in v4) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        function f7() {
FuzzerInjectionPoint(7);
            return f7;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f7.compile = v6;
FuzzerInjectionPoint(10);
        f7.compile = "symbol";
FuzzerInjectionPoint(11);
        v6 **= 523265216;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return Float32Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);