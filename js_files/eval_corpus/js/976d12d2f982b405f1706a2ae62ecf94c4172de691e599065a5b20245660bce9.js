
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
            a10.a = v7;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v14 = new Uint16Array();
FuzzerInjectionPoint(13);
        function f15(a16, a17) {
FuzzerInjectionPoint(14);
            function f19(a20, a21, a22) {
FuzzerInjectionPoint(15);
                return v14;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f19(a17, 5.0, f15);
FuzzerInjectionPoint(18);
            return f19;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return F8;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(23);
    f3();
FuzzerInjectionPoint(24);
    return a1;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0(f0());
FuzzerInjectionPoint(27);