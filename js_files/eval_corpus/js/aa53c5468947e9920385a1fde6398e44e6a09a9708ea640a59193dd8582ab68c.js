
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v5 = 151 / 151;
FuzzerInjectionPoint(3);
    const v6 = new Uint32Array(128);
FuzzerInjectionPoint(4);
    let v7 = v5 / v5;
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        v6[v7] = 42540;
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v9 = f8();
FuzzerInjectionPoint(10);
    ~(v7++);
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);