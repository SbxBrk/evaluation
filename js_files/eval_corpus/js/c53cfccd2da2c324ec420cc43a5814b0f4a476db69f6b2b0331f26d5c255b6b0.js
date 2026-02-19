
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    ([4,-61572,9,1957989437,1073741824,128,-2]).reverse();
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        a4 ?? a4;
FuzzerInjectionPoint(5);
        const v8 = [-865879.4747004735];
FuzzerInjectionPoint(6);
        v8.b = v8;
FuzzerInjectionPoint(7);
        function f9() {
FuzzerInjectionPoint(8);
            return { ...v8 };
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3();
FuzzerInjectionPoint(13);
    f3();
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v13 = f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
v13();
FuzzerInjectionPoint(20);