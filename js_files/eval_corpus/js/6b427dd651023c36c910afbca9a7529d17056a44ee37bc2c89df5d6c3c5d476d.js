
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let v3 = -4294967295;
FuzzerInjectionPoint(4);
    v3--;
FuzzerInjectionPoint(5);
    function f5(a6) {
FuzzerInjectionPoint(6);
        const v7 = a6 ^ a6;
FuzzerInjectionPoint(7);
        v7 * v7;
FuzzerInjectionPoint(8);
        Number.isNaN(Math.log2([536870912,4]));
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5.length;
FuzzerInjectionPoint(11);
    f5(v3);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);