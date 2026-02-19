
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -510.0538803166579;
FuzzerInjectionPoint(2);
v1 = -1000000000000.0;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v7 = ~true;
FuzzerInjectionPoint(5);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(7);
            function f13(a14, a15) {
FuzzerInjectionPoint(8);
                Math.log10(v12);
FuzzerInjectionPoint(9);
                return f8;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            try { f13.call(v1); } catch (e) {}
FuzzerInjectionPoint(12);
            f13(v7);
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return f2;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f8(f8, v1, a4);
FuzzerInjectionPoint(17);
    return f2;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v21 = f2(v1, -1000000000000.0, -1000000000000.0);
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(22);
f2(v21, v21, v1);
FuzzerInjectionPoint(23);