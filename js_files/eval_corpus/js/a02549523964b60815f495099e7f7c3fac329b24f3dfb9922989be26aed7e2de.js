
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return a3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        try { new a7(); } catch (e) {}
FuzzerInjectionPoint(8);
        const v12 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(9);
        function f13(a14, a15, a16) {
FuzzerInjectionPoint(10);
            a15[1] = a15;
FuzzerInjectionPoint(11);
            const v17 = [-1.0];
FuzzerInjectionPoint(12);
            function f18(a19, a20, a21) {
FuzzerInjectionPoint(13);
                a19.pop(a2);
FuzzerInjectionPoint(14);
                a19.g = Array;
FuzzerInjectionPoint(15);
                return a20;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f18(v12);
FuzzerInjectionPoint(18);
            f18(v17);
FuzzerInjectionPoint(19);
            return this;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        f13(v12, -498907112);
FuzzerInjectionPoint(22);
        f13(Uint8Array, v12);
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(24);
        return f13;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(27);
    this.a = a2;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
new F0(F0);
FuzzerInjectionPoint(30);