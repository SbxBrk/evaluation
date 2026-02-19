
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [-9223372036854775808,-4];
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        v2.length %= -268435456;
FuzzerInjectionPoint(5);
        function F6(a8, a9, a10) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            this.d = Math;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v11 = new F6(v2, F6, v2);
FuzzerInjectionPoint(10);
        const v12 = new F6(v11, f1, -268435456);
FuzzerInjectionPoint(11);
        return v12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f3(v2);
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
    return f3();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);