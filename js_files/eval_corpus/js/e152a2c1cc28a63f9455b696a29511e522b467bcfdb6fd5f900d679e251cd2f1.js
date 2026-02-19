
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    try { Reflect.ownKeys(); } catch (e) {}
FuzzerInjectionPoint(6);
    let v6 = 2098;
FuzzerInjectionPoint(7);
    function f7(a8) {
FuzzerInjectionPoint(8);
        const v9 = { maxByteLength: v6 };
FuzzerInjectionPoint(9);
        v6 <<= 9007199254740990;
FuzzerInjectionPoint(10);
        return f7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f7();
FuzzerInjectionPoint(13);
    C0.prototype;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();