
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.1545548623775268,Infinity];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (const v3 in "2") {
FuzzerInjectionPoint(4);
        try { v0.reduce(); } catch (e) {}
FuzzerInjectionPoint(5);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
            v5++;
FuzzerInjectionPoint(7);
            function f7() {
FuzzerInjectionPoint(8);
                return f7;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return "2";
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);