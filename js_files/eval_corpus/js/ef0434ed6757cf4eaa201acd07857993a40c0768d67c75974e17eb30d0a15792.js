
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            function F6() {
FuzzerInjectionPoint(5);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
                class C9 extends Date {

                }
FuzzerInjectionPoint(8);
                function f10(a11, a12, a13) {
FuzzerInjectionPoint(9);
                    const v14 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(10);
                    try { v14.reduceRight(C9); } catch (e) {}
FuzzerInjectionPoint(11);
                    const v16 = v14.flat();
FuzzerInjectionPoint(12);
                    v16[1] = v16;
FuzzerInjectionPoint(13);
                    return C9;
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
                f10(a2, f10, f10);
FuzzerInjectionPoint(16);
                f10();
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            new F6();
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return a3;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f4();
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v21 = f0(f0, f0, f0);
FuzzerInjectionPoint(26);
f0(f0, v21, v21);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0();