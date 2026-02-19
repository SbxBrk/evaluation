
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = 151 / 151;
FuzzerInjectionPoint(3);
    let v4 = v3 / v3;
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        const v7 = undefined % undefined;
FuzzerInjectionPoint(6);
        v7 - v7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    v4++;
FuzzerInjectionPoint(11);
    const v12 = new Uint32Array(151);
FuzzerInjectionPoint(12);
    v12[127];
FuzzerInjectionPoint(13);
    return v12.values()?.next;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);