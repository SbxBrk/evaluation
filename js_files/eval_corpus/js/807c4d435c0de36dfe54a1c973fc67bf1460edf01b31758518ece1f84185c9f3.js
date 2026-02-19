
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
            v2[v3];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        [[-Infinity,8.72776997471745e+307,3.0]];
FuzzerInjectionPoint(8);
        const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
            Int32Array.e = v8;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return f0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v10 = f1();
FuzzerInjectionPoint(15);
    f1();
FuzzerInjectionPoint(16);
    return v10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);