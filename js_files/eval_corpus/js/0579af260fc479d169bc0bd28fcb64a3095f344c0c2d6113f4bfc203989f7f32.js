
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return C1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    let v9 = 0;
FuzzerInjectionPoint(8);
    do {
FuzzerInjectionPoint(9);
        try { a7(a7, 798851530, C1); } catch (e) {}
FuzzerInjectionPoint(10);
        v9++;
FuzzerInjectionPoint(11);
    } while (v9 < 0)
FuzzerInjectionPoint(12);
    const v15 = Array();
FuzzerInjectionPoint(13);
    try { v15.find(f5, v15); } catch (e) {}
FuzzerInjectionPoint(14);
    const t13 = Array();
FuzzerInjectionPoint(15);
    t13[103] = -0.0;
FuzzerInjectionPoint(16);
    return v9;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f5(f2, f5);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(20);
f5(798851530, 798851530, f5);