
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v5 = undefined % undefined;
FuzzerInjectionPoint(4);
        v5 / v5;
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f3();
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
    const v9 = new Uint32Array(151);
FuzzerInjectionPoint(10);
    const v10 = v9[127];
FuzzerInjectionPoint(11);
    const v11 = v10 * v10;
FuzzerInjectionPoint(12);
    const v13 = v9.values().next;
FuzzerInjectionPoint(13);
    let v14;
FuzzerInjectionPoint(14);
    try { v14 = v13(v13, v11, Uint32Array, v11); } catch (e) {}
FuzzerInjectionPoint(15);
    return v14;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);