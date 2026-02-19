
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v2 = {};
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        const v4 = v3 >>> v3;
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            v4 > 901183.0124282748 ? v4 : 901183.0124282748;
FuzzerInjectionPoint(8);
            typeof v2.e === "number";
FuzzerInjectionPoint(9);
            for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return v2;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        f6();
FuzzerInjectionPoint(14);
        v1[v3];
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return v1;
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