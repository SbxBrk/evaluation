
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-268435456,12,268435439,14141,19968442,64,56122303,7];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v1[v2];
FuzzerInjectionPoint(5);
        function f4() {
FuzzerInjectionPoint(6);
            const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
            for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
                v5[v6];
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return v5;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f4();
FuzzerInjectionPoint(13);
        let v9 = v3 ^ v3;
FuzzerInjectionPoint(14);
        v9++;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f11() {
FuzzerInjectionPoint(17);
        return f11;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f11;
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