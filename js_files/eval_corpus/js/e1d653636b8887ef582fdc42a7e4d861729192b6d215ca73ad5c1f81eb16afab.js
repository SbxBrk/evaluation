
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        const v8 = {};
FuzzerInjectionPoint(4);
        `bigint${v8}-2${v8}x4Mx`;
FuzzerInjectionPoint(5);
        return a1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4(f4, f0, f4);
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
        return a14;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f12.f = f12;
FuzzerInjectionPoint(13);
    function f16() {
FuzzerInjectionPoint(14);
        return a3;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f16.apply;
FuzzerInjectionPoint(17);
    function f18(a19, a20, a21) {
FuzzerInjectionPoint(18);
        return a19;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f18();
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
const v24 = f0(f0, f0, f0);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0(f0, f0, v24);
FuzzerInjectionPoint(27);