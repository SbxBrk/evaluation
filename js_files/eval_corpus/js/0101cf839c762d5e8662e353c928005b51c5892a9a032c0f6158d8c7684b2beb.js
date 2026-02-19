
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        try { ("HJm").lastIndexOf(F0); } catch (e) {}
FuzzerInjectionPoint(7);
        const v10 = Math.ceil(!v5);
FuzzerInjectionPoint(8);
        v10 - v10;
FuzzerInjectionPoint(9);
        v5 << "HJm";
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);