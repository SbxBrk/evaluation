
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        let v5 = undefined;
FuzzerInjectionPoint(4);
        const v6 = [-865879.4747004735];
FuzzerInjectionPoint(5);
        function f7() {
FuzzerInjectionPoint(6);
            const v8 = v5--;
FuzzerInjectionPoint(7);
            const v9 = { ...v6 };
FuzzerInjectionPoint(8);
            return v8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return a3;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f1(f0, f0, f1);
FuzzerInjectionPoint(13);
    f1();
FuzzerInjectionPoint(14);
    f1();
FuzzerInjectionPoint(15);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v14 = f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
v14();
FuzzerInjectionPoint(23);