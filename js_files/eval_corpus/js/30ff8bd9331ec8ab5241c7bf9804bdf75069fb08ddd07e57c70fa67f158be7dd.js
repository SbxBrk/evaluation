
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = {};
FuzzerInjectionPoint(3);
    v3.h = v3;
FuzzerInjectionPoint(4);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        const v6 = v4[v5];
FuzzerInjectionPoint(7);
        const v7 = v3--;
FuzzerInjectionPoint(8);
        v7 / v7;
FuzzerInjectionPoint(9);
        v6?.forEach;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Array(1820);
FuzzerInjectionPoint(12);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(13);
        function f12() {
FuzzerInjectionPoint(14);
            return f12;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        try { Reflect.set(); } catch (e) {}
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f0;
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