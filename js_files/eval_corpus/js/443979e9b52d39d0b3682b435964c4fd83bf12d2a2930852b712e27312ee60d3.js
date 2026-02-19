
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -929215099;
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
            v1--;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v5 = f2();
FuzzerInjectionPoint(10);
    function f6() {
FuzzerInjectionPoint(11);
        return f6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v8 = new Set();
FuzzerInjectionPoint(14);
    function f9() {
FuzzerInjectionPoint(15);
        v8[0];
FuzzerInjectionPoint(16);
        ({}).p(f9);
FuzzerInjectionPoint(17);
        return v5;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v5;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);