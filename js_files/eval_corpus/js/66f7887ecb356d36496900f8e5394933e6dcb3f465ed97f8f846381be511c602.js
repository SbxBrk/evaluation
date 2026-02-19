
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Math.acosh();
FuzzerInjectionPoint(3);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(5);
            let v12;
FuzzerInjectionPoint(6);
            try { v12 = ("55855").repeat(v5); } catch (e) {}
FuzzerInjectionPoint(7);
            v12.slice(v12);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f7();
FuzzerInjectionPoint(12);
    return Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f15(a16, a17, a18) {
FuzzerInjectionPoint(15);
    const v20 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f1);
FuzzerInjectionPoint(16);
    v20.d = v20;
FuzzerInjectionPoint(17);
    return f15;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f15();
FuzzerInjectionPoint(20);
f15();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(22);
f15();
FuzzerInjectionPoint(23);