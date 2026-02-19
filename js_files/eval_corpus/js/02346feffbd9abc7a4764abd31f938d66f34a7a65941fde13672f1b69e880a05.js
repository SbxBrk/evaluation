
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function f2() {
FuzzerInjectionPoint(4);
            return f2;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f3(a4) {
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v5 = f3.constructor;
FuzzerInjectionPoint(11);
    let v7 = 1.821795989686298e+307;
FuzzerInjectionPoint(12);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(13);
        try { ("toSorted").match(...v8); } catch (e) {}
FuzzerInjectionPoint(14);
        --v7;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v5();
FuzzerInjectionPoint(17);
    eval();
FuzzerInjectionPoint(18);
    return eval;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);