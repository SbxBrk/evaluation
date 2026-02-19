
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\P{Decimal_Number}/udsgy;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let v3 = 10;
FuzzerInjectionPoint(4);
    for (;

        (() => {
FuzzerInjectionPoint(6);
            const v4 = v3--;
FuzzerInjectionPoint(7);
            v4 === v4;
FuzzerInjectionPoint(8);
            return v4;
FuzzerInjectionPoint(9);
        })();

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let v6;
FuzzerInjectionPoint(13);
    try { v6 = (1000000.0).toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(14);
    function F7() {
FuzzerInjectionPoint(15);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(17);
            return a11;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f9(v0, v6);
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return v6;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(26);
f2();