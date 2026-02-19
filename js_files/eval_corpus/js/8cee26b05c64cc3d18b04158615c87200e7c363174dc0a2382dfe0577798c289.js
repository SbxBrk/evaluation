
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = undefined;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
            v2--;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v7 = undefined ?? undefined;
FuzzerInjectionPoint(8);
        function F8(a10, a11, a12) {
FuzzerInjectionPoint(9);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            this.a = v7;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return F8;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
    f3();
FuzzerInjectionPoint(16);
    return f3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0());
FuzzerInjectionPoint(19);