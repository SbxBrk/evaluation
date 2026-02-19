
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    let v3 = -663532.7850352083;
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
    const v7 = 151 / 151;
FuzzerInjectionPoint(5);
    const v8 = new Uint32Array(128);
FuzzerInjectionPoint(6);
    let v9 = v7 / v7;
FuzzerInjectionPoint(7);
    function f10() {
FuzzerInjectionPoint(8);
        if (v3) {
FuzzerInjectionPoint(9);
            v8[v9] = 42540;
FuzzerInjectionPoint(10);
        } else {
FuzzerInjectionPoint(11);
            v8[0];
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return v3;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f10();
FuzzerInjectionPoint(16);
    v9++;
FuzzerInjectionPoint(17);
    return f10;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);