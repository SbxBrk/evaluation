
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-16787,-1098236850];
FuzzerInjectionPoint(3);
    function F2(a4, a5) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f7(a8) {
FuzzerInjectionPoint(9);
            class C9 {

            }
FuzzerInjectionPoint(11);
            return a8;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        Object.defineProperty(this, "f", { enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(14);
        this.f = a4;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v10 = new F2(v1);
FuzzerInjectionPoint(17);
    return v10;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();