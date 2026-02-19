
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = a1 ?? a1;
FuzzerInjectionPoint(3);
    ([9007199254740992,2103158854,6,9,8,512,-8,7]).toString();
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
            v2 | -11;
FuzzerInjectionPoint(7);
            let [,v10,v11,v12] = [536870912,4];
FuzzerInjectionPoint(8);
            v10 | v10;
FuzzerInjectionPoint(9);
            v11 ?? v11;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(f0);
FuzzerInjectionPoint(19);