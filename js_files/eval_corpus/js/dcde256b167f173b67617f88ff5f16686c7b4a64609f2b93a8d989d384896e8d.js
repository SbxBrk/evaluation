
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date(Date);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        function f4() {
FuzzerInjectionPoint(5);
            function f6(a7) {
FuzzerInjectionPoint(6);
                return f4;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f6(-4294967295, v1, v3);
FuzzerInjectionPoint(9);
            return f4;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
        f4();
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v11 = new WeakMap();
FuzzerInjectionPoint(15);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(16);
        const v16 = { [v11]: a14 };
FuzzerInjectionPoint(17);
        return Date;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v11;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);