
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        v2 **= 523265216;
FuzzerInjectionPoint(4);
        function f3() {
FuzzerInjectionPoint(5);
            for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f3();
FuzzerInjectionPoint(9);
        const v6 = [0.7494214849775932,316216.4987450703,0.04852595334522636,0.7110484197614129,-1.7976931348623157e+308];
FuzzerInjectionPoint(10);
        let v7 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(11);
        function f8(a9) {
FuzzerInjectionPoint(12);
            v7 **= v6;
FuzzerInjectionPoint(13);
            return 523265216;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);