
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    function f2() {
FuzzerInjectionPoint(5);
        const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
            const v5 = v3[v4];
FuzzerInjectionPoint(8);
            v5 || v5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return v3;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v7 = f2();
FuzzerInjectionPoint(13);
    v7[5] = v7;
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();