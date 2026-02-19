
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        return f5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v6 = f5.call;
FuzzerInjectionPoint(8);
    try { v6(0.22909384592354554, 0.22909384592354554, -1782713591n); } catch (e) {}
FuzzerInjectionPoint(9);
    arguments.b = arguments;
FuzzerInjectionPoint(10);
    return 0.22909384592354554;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(f3(-1782713591n));
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3(C2, -1782713591n, 0.22909384592354554);