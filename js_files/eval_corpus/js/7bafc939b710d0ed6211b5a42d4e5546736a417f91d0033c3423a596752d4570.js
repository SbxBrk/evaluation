
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [4294967296,-9007199254740991,-103731848];
FuzzerInjectionPoint(3);
    v2[79] = 1;
FuzzerInjectionPoint(4);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
        v2[7];
FuzzerInjectionPoint(6);
        function f8() {
FuzzerInjectionPoint(7);
            return f8;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v9 = f8();
FuzzerInjectionPoint(10);
        function f10(a11, a12) {
FuzzerInjectionPoint(11);
            %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(12);
            return f3;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return f8;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v13 = f3();
FuzzerInjectionPoint(17);
    return f3(v13, f3, v13);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);