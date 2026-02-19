
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("9223372036854775807").fontcolor;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    a4--;
FuzzerInjectionPoint(4);
    function f7(a8, a9) {
FuzzerInjectionPoint(5);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
            [v10,a5,v10,...v10] = Uint8Array;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return a8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    try { Array(a5); } catch (e) {}
FuzzerInjectionPoint(11);
    return v2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
    const v18 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f3);
FuzzerInjectionPoint(15);
    v18 << v18;
FuzzerInjectionPoint(16);
    return a16;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v20 = f13();
FuzzerInjectionPoint(19);
const v21 = f13(v20, f3, v2);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(21);
f13(v20, v20, v21);
FuzzerInjectionPoint(22);