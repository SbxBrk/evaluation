
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        v5[5] = v5;
FuzzerInjectionPoint(5);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
            v6++;
FuzzerInjectionPoint(7);
            const v8 = v5[v6];
FuzzerInjectionPoint(8);
            let v9 = v8 * v8;
FuzzerInjectionPoint(9);
            const v10 = v9++;
FuzzerInjectionPoint(10);
            v10 & v10;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return a3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f4();
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0(f0, v13, v13));
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);