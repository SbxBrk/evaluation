
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    try { a5(); } catch (e) {}
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(8);
            v10++;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return Array;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Array.toString = f9;
FuzzerInjectionPoint(13);
    let v12;
FuzzerInjectionPoint(14);
    try { v12 = Array.toString(f9); } catch (e) {}
FuzzerInjectionPoint(15);
    v12.e = v12;
FuzzerInjectionPoint(16);
    return Array;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v13 = f3(f0, f3);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3(f3, v13, f0);
FuzzerInjectionPoint(21);