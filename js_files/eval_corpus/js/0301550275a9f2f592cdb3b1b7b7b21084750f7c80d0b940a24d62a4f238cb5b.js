
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    try { f4(); } catch (e) {}
FuzzerInjectionPoint(7);
    function f6() {
FuzzerInjectionPoint(8);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(9);
            let [,v9,v10,v11] = [536870912,4];
FuzzerInjectionPoint(10);
            v9 | v9;
FuzzerInjectionPoint(11);
            v10 ?? v10;
FuzzerInjectionPoint(12);
            f4();
FuzzerInjectionPoint(13);
            f4();
FuzzerInjectionPoint(14);
            f4();
FuzzerInjectionPoint(15);
            %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v17 = f6();
FuzzerInjectionPoint(19);
    return v17 ?? v17;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v19 = f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(24);
f1(v19);
FuzzerInjectionPoint(25);