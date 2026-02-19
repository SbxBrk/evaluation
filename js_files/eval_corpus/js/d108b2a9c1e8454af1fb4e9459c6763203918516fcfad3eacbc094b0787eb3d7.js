
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = -(-663532.7850352083);
FuzzerInjectionPoint(3);
    let v4 = v3 << v3;
FuzzerInjectionPoint(4);
    v4--;
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
        return Array;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(v6, "n", { configurable: true, enumerable: true, get: f7 });
FuzzerInjectionPoint(10);
    try { v6.n(v4); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);