
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -4294967295;
FuzzerInjectionPoint(3);
    const v2 = v1--;
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        a4 < a4;
FuzzerInjectionPoint(6);
        const v6 = { a: v1 };
FuzzerInjectionPoint(7);
        return v2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3.e = f3;
FuzzerInjectionPoint(10);
    f3(v1);
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);