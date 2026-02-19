
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [,,];
FuzzerInjectionPoint(2);
const v2 = [,,];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        return f4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v6 = [f4];
FuzzerInjectionPoint(8);
    Reflect.apply(v1.forEach, v2, v6);
FuzzerInjectionPoint(9);
    const v9 = f4 != undefined;
FuzzerInjectionPoint(10);
    if (!v9) {
FuzzerInjectionPoint(11);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return v9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);