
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
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = a5(a4); } catch (e) {}
FuzzerInjectionPoint(7);
    function f9() {
FuzzerInjectionPoint(8);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
            v10++;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return Array;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Array.toString = f9;
FuzzerInjectionPoint(14);
    let v12;
FuzzerInjectionPoint(15);
    try { v12 = Array.toString(Array, a5, f3, f0, v7); } catch (e) {}
FuzzerInjectionPoint(16);
    const v13 = v12.toString();
FuzzerInjectionPoint(17);
    v13.d = v13;
FuzzerInjectionPoint(18);
    return f9;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v14 = f3(f0, f3);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(22);
f3(f0, f3, v14);
FuzzerInjectionPoint(23);