
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        try { ("").substr(178, a4); } catch (e) {}
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(C1, "valueOf", { configurable: true, enumerable: true, get: f2 });
FuzzerInjectionPoint(10);
const v10 = new Uint16Array(140);
FuzzerInjectionPoint(11);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(12);
    for (const v15 in a13) {
FuzzerInjectionPoint(13);
        C1.valueOf(536870887n);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a14;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f11(f11(v10, v10), 178, f11);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(19);
f11();