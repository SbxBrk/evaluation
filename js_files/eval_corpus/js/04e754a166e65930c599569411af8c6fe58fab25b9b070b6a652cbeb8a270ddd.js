
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f0.toString = f0;
FuzzerInjectionPoint(4);
new Float32Array();
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v5 = [4294967296,-9007199254740991,-103731848];
FuzzerInjectionPoint(7);
    v5[79] = 10;
FuzzerInjectionPoint(8);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(9);
        v5[7];
FuzzerInjectionPoint(10);
        function f11() {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        function f12(a13, a14) {
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f6();
FuzzerInjectionPoint(17);
    f6();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(22);
f4();
FuzzerInjectionPoint(23);