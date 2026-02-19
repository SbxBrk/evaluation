
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 268435440 >> ~268435440;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        const v7 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(5);
        v7[0] = v7[0];
FuzzerInjectionPoint(6);
        return 1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
    const v11 = Array(v2);
FuzzerInjectionPoint(11);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(12);
        const v13 = v11 == v11;
FuzzerInjectionPoint(13);
        v13 && v13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);