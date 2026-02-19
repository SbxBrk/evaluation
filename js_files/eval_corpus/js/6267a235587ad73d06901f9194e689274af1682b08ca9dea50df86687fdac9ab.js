
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        const v13 = f5 * 23588;
FuzzerInjectionPoint(7);
        Math.cbrt(23588);
FuzzerInjectionPoint(8);
        Math.hypot();
FuzzerInjectionPoint(9);
        v13 ** v13;
FuzzerInjectionPoint(10);
        Int8Array % -4294967295;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f7(v1, Float32Array, v1);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);