
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f2();
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    let v10 = 0;
FuzzerInjectionPoint(8);
    do {
FuzzerInjectionPoint(9);
        try { a8(a8, 798851530, C1); } catch (e) {}
FuzzerInjectionPoint(10);
        v10++;
FuzzerInjectionPoint(11);
    } while (v10 < 0)
FuzzerInjectionPoint(12);
    const v16 = Array();
FuzzerInjectionPoint(13);
    try { v16.toString(); } catch (e) {}
FuzzerInjectionPoint(14);
    try { v16.find(v5); } catch (e) {}
FuzzerInjectionPoint(15);
    const v20 = Array();
FuzzerInjectionPoint(16);
    v20[103] = a8;
FuzzerInjectionPoint(17);
    try { v20(); } catch (e) {}
FuzzerInjectionPoint(18);
    v20[103] = -0.0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f6();
FuzzerInjectionPoint(21);
f6(f2, f6);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(23);
f6();