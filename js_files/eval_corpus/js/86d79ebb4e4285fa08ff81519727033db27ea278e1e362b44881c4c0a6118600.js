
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
            return f1;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f3();
FuzzerInjectionPoint(10);
        const v6 = [0.9772455141724912,Infinity,1.0,1e-15,549.702144326998,0.0,-5.0,-0.7072446822207556,Infinity,-823.9906336815426];
FuzzerInjectionPoint(11);
        let v7 = [-10,10,-2147483649,127,60744,38882,31280,-23071,255];
FuzzerInjectionPoint(12);
        function f8(a9) {
FuzzerInjectionPoint(13);
            v7 **= v6;
FuzzerInjectionPoint(14);
            return v6;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return 523265216;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);